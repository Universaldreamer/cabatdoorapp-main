import { useTranslation } from "react-i18next";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const Testimonials = () => {
  const { t } = useTranslation();
  
  const testimonials = [
    {
      name: "Rajesh Kumar",
      role: "Business Professional",
      content: "Excellent service! The driver was punctual and the car was clean. Will definitely book again.",
      rating: 5,
    },
    {
      name: "Priya Sharma",
      role: "Frequent Traveler",
      content: "Very reliable service. Used it multiple times for airport transfers. Highly recommended!",
      rating: 5,
    },
    {
      name: "Amit Patel",
      role: "Tourist",
      content: "Great experience! The booking process was smooth and the rates were reasonable.",
      rating: 5,
    },
    {
      name: "Sneha Reddy",
      role: "Corporate Client",
      content: "Professional drivers and well-maintained vehicles. Perfect for business travel.",
      rating: 5,
    },
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {t('testimonials.title')}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our satisfied customers have to say about their experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4 text-sm">
                  "{testimonial.content}"
                </p>
                <div>
                  <div className="font-semibold">{testimonial.name}</div>
                  <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;