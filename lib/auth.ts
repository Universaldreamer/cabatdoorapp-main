import NextAuth from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import CredentialsProvider from 'next-auth/providers/credentials';
import dbConnect from './mongodb';
import User from '@/models/User';
import { comparePassword } from './auth-utils';

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        identifier: { label: 'Email or Phone', type: 'text' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        console.log('🔐 Credentials Provider - Authorize called');
        console.log('Identifier:', credentials?.identifier);

        if (!credentials?.identifier || !credentials?.password) {
          console.log('❌ Missing credentials');
          return null;
        }

        try {
          await dbConnect();
          console.log('✅ Database connected');

          // Check if identifier is email or phone number
          const isEmail = /^\S+@\S+\.\S+$/.test(credentials.identifier);
          const query = isEmail
            ? { email: credentials.identifier }
            : { phone: credentials.identifier };

          console.log('🔍 Searching for user with:', query);

          const user = await (User as any).findOne(query).select('+password');

          if (!user) {
            console.log('❌ User not found');
            return null;
          }

          console.log('✅ User found:', { id: user._id, email: user.email, role: user.role });

          if (!user.isActive) {
            console.log('❌ User not active');
            return null;
          }

          const isValidPassword = await user.comparePassword(credentials.password);

          if (!isValidPassword) {
            console.log('❌ Invalid password');
            return null;
          }

          console.log('✅ Password valid');

          const userObject = {
            id: user._id.toString(),
            email: user.email,
            name: user.name,
            phone: user.phone,
            role: user.role,
          };

          console.log('✅ Returning user object:', userObject);

          return userObject;
        } catch (error) {
          console.error('❌ Auth error:', error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      if (account?.provider === 'google') {
        try {
          await dbConnect();

          // Check if user exists with this email
          const existingUser = await (User as any).findOne({ email: user.email });

          if (!existingUser) {
            console.log('📝 Creating new user from Google profile');
            try {
              const newUser = await (User as any).create({
                name: user.name,
                email: user.email,
                phone: '', // Will be updated later
                role: 'user',
                isActive: true,
                // No password for Google users
              });
              console.log('✅ New Google user created:', newUser._id);

              user.id = newUser._id.toString();
              user.phone = '';
              user.role = 'user';
            } catch (createError) {
              console.error('❌ Error creating Google user:', createError);
              return false;
            }
          } else {
            console.log('✅ Google user exists, updating session');
            user.id = existingUser._id.toString();
            user.phone = existingUser.phone || '';
            user.role = existingUser.role;
          }

          return true;
        } catch (error) {
          console.error('❌ Google sign-in error:', error);
          return false;
        }
      }

      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.phone = user.phone;
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id || token.sub!;
        session.user.role = token.role as string;
        session.user.phone = token.phone as string;
      }
      return session;
    },
  },
  pages: {
    signIn: '/auth',
  },
  session: {
    strategy: 'jwt' as const,
  },
};

export default NextAuth(authOptions);
