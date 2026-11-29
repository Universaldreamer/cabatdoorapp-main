import { useTranslation } from "react-i18next";
import { Car, Users, Clock, Download } from "lucide-react";

const Stats = () => {
  const { t } = useTranslation();
  
  const stats = [
    {
      icon: Car,
      label: t('stats.ridesServed'),
      value: "1000K+",
    },
    {
      icon: Users,
      label: t('stats.happyCustomers'),
      value: "400K+",
    },
    {
      icon: Clock,
      label: t('stats.onTimePickup'),
      value: "99.9%",
    },
    {
      icon: Download,
      label: t('stats.appDownloads'),
      value: "100K+",
    },
  ];

  return (
    <section className="py-12 bg-secondary/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 text-center shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex justify-center mb-4">
                <div className="bg-secondary/10 p-3 rounded-full">
                  <stat.icon className="w-8 h-8 text-secondary" />
                </div>
              </div>
              <div className="text-3xl font-bold text-secondary mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
