import { MapPin } from "lucide-react";

const LocationMap = () => {
  const locations = [
    { city: "Mumbai", zones: "Andheri, Bandra, Powai" },
    { city: "Delhi", zones: "Connaught Place, Karol Bagh" },
    { city: "Bangalore", zones: "Koramangala, Indiranagar" },
    { city: "Pune", zones: "Hinjewadi, Viman Nagar" },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Service Locations
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We operate across major cities and their surrounding areas. Find us in a location near you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {locations.map((location, index) => (
            <div
              key={index}
              className="flex items-start gap-4 p-6 rounded-lg border bg-card hover:shadow-lg transition-shadow"
            >
              <div className="bg-primary/10 p-3 rounded-full">
                <MapPin className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">{location.city}</h3>
                <p className="text-muted-foreground">Areas: {location.zones}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="rounded-lg overflow-hidden border shadow-lg h-96">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d30767.89449882689!2d72.82772847431642!3d19.076090000000008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c6306644edc1%3A0x5da4ed8f8d648c69!2sMumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Service Locations Map"
          />
        </div>
      </div>
    </section>
  );
};

export default LocationMap;