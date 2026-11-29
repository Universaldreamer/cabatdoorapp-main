import { Navigation } from "@/components/Navigation";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "10 Tips for Safe Taxi Travel",
      excerpt: "Discover essential safety tips that every passenger should know when booking and riding in a taxi.",
      category: "Safety",
      date: "Nov 5, 2025",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?w=800&h=400&fit=crop",
    },
    {
      id: 2,
      title: "How to Save Money on Your Daily Commute",
      excerpt: "Learn smart strategies to reduce your transportation costs without compromising on comfort and reliability.",
      category: "Tips",
      date: "Nov 3, 2025",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=400&fit=crop",
    },
    {
      id: 3,
      title: "The Future of Urban Transportation",
      excerpt: "Explore how technology is reshaping the taxi industry and what it means for passengers and drivers.",
      category: "Technology",
      date: "Nov 1, 2025",
      readTime: "6 min read",
      image: "https://images.unsplash.com/photo-1485463611174-f302f6a5c1c9?w=800&h=400&fit=crop",
    },
    {
      id: 4,
      title: "Airport Transfer Guide: Everything You Need to Know",
      excerpt: "A comprehensive guide to hassle-free airport transfers, from booking to arrival at your destination.",
      category: "Travel",
      date: "Oct 28, 2025",
      readTime: "7 min read",
      image: "https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?w=800&h=400&fit=crop",
    },
    {
      id: 5,
      title: "Eco-Friendly Transportation Options",
      excerpt: "Learn about our commitment to sustainability and how choosing the right ride can reduce your carbon footprint.",
      category: "Environment",
      date: "Oct 25, 2025",
      readTime: "5 min read",
      image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&h=400&fit=crop",
    },
    {
      id: 6,
      title: "Meet Our Professional Drivers",
      excerpt: "Get to know the dedicated professionals who make your journey safe, comfortable, and enjoyable.",
      category: "Company",
      date: "Oct 22, 2025",
      readTime: "4 min read",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-16 animate-fade-in">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our <span className="text-primary">Blog</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Stay updated with the latest tips, news, and insights about transportation and our services.
            </p>
          </div>

          {/* Blog Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post, index) => (
              <Card key={post.id} className="overflow-hidden hover:shadow-xl transition-all hover:-translate-y-1 animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
                <CardHeader>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="secondary">{post.category}</Badge>
                  </div>
                  <h3 className="text-xl font-bold text-foreground hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                  <div className="flex items-center justify-between text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                  <Button variant="ghost" className="w-full group">
                    Read More
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Blog;
