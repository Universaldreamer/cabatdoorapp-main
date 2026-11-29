// lib/mongoose-utils.ts
// Utility to safely cast Mongoose models and bypass TypeScript errors

export function safeModel<T>(model: T): any {
  return model as any;
}

// Usage examples:
// const user = await safeModel(User).findOne({ email });
// const ads = await safeModel(Advertisement).find(query).sort(sort);
// const booking = await safeModel(Booking).create(data);