import { useText } from "@/lib/farmerI18n";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Cookie } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const STORAGE_KEY = "agropath-cookie-consent";

const CookieConsent = () => {
  const tr = useText();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) !== "accepted") setVisible(true);
    } catch {
      // localStorage unavailable — stay hidden
    }
  }, []);

  const accept = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "accepted");
    } catch {
      // ignore
    }
    setVisible(false);
    window.dispatchEvent(new Event("agropath-consent-accepted"));
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-label={tr("Cookie notice")}
          data-cookie-consent
          className="fixed bottom-4 start-4 end-4 z-40 sm:left-auto sm:end-6 sm:bottom-6 sm:max-w-md"
        >
          <div className="bg-card/95 backdrop-blur-lg border border-border rounded-2xl shadow-lg p-4 sm:p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 shrink-0 rounded-xl bg-primary/10 flex items-center justify-center">
                <Cookie className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-muted-foreground leading-relaxed">{tr("This site uses cookies to understand site traffic via Google Analytics. By continuing to browse, you agree to our use of cookies.")}</p>
                <div className="flex items-center gap-3 mt-3">
                  <Button
                    onClick={accept}
                    className="min-h-11 px-5 rounded-xl bg-primary text-primary-foreground text-sm font-semibold hover:opacity-90 transition-opacity"
                  >{tr("Accept")}</Button>
                  <Link
                    to="/privacy-policy"
                    className="min-h-11 inline-flex items-center text-sm font-medium text-primary hover:underline"
                  >{tr("Privacy Policy")}</Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;
