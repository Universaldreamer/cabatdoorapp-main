"use client";
import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { X, Tag } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { toast } from "sonner";

interface Offer {
  id: string;
  title: string;
  description: string;
  discount_percentage: number;
  code: string;
  valid_until: string;
}

const OfferBanner = () => {
  const { t } = useTranslation();
  const [offers, setOffers] = useState<Offer[]>([]);
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
  const [showBanner, setShowBanner] = useState(true);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    fetchActiveOffers();
  }, []);

  const fetchActiveOffers = async () => {
    if (!supabase) return;
    try {
      const { data, error } = await supabase
        .from("offers")
        .select("*")
        .eq("active", true)
        .gte("valid_until", new Date().toISOString())
        .order("created_at", { ascending: false });

      if (error) throw error;
      if (data && data.length > 0) {
        setOffers(data);
      }
    } catch (error) {
      console.error("Error fetching offers:", error);
    }
  };

  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success(t('offers.codeCopied'));
  };

  if (!showBanner || offers.length === 0) return null;

  const currentOffer = offers[0];

  return (
    <>
      <div className="bg-gradient-to-r from-primary to-secondary text-primary-foreground px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 flex-1">
            <Tag className="h-5 w-5 flex-shrink-0" />
            <div className="flex-1">
              <p className="font-semibold text-sm md:text-base">
                {currentOffer.title} - Use code: {currentOffer.code}
              </p>
              <p className="text-xs opacity-90 hidden sm:block">
                {t('offers.validUntil')} {new Date(currentOffer.valid_until).toLocaleDateString()}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setSelectedOffer(currentOffer);
                setDialogOpen(true);
              }}
            >
              {t('offers.viewAll')}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="text-primary-foreground hover:bg-primary-foreground/20"
              onClick={() => setShowBanner(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">{t('offers.activeOffers')}</DialogTitle>
            <DialogDescription>
              {t('offers.chooseOffer')}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            {offers.map((offer) => (
              <div
                key={offer.id}
                className="p-6 border rounded-lg bg-gradient-to-br from-primary/5 to-secondary/5 hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold">{offer.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {offer.description}
                    </p>
                  </div>
                  <div className="text-2xl font-bold text-secondary">
                    {offer.discount_percentage}% OFF
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <code className="px-3 py-1 bg-background border rounded font-mono text-sm">
                      {offer.code}
                    </code>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleCopyCode(offer.code)}
                    >
                      {t('offers.copyCode')}
                    </Button>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {t('offers.validUntil')} {new Date(offer.valid_until).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default OfferBanner;