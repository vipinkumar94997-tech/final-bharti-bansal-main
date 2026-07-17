import { motion } from "framer-motion";
import { useSiteSettings } from "@/hooks/use-site-settings";

// Official WhatsApp glyph (white-on-green, single path)
const WhatsAppGlyph = () => (
  <svg viewBox="0 0 32 32" className="w-9 h-9" aria-hidden="true">
    <path
      fill="#FFFFFF"
      d="M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.715.315-.53.573-1.117 1.232-1.117 2.087 0 .817.546 1.992.876 2.738.43.973.788 1.59 1.31 2.42.946 1.49 2.434 2.79 4.097 3.49.401.172.832.358 1.277.473.515.143 1.03.114 1.602.114.945 0 2.05-.43 2.45-1.146.245-.43.245-.86.143-1.31-.116-.43-.687-.66-1.057-.83-.39-.176-1.518-.66-1.747-.66Zm-2.929 7.913a9.46 9.46 0 0 1-5.067-1.46l-.36-.213-3.732.977.997-3.638-.23-.373a9.41 9.41 0 0 1-1.44-5.014c0-5.198 4.231-9.43 9.432-9.43a9.36 9.36 0 0 1 6.668 2.764 9.36 9.36 0 0 1 2.762 6.671c0 5.2-4.232 9.715-9.43 9.715Zm8.027-17.747A11.296 11.296 0 0 0 16.18 4c-6.244 0-11.32 5.075-11.323 11.318 0 1.996.52 3.945 1.515 5.66L4.787 27l6.16-1.614c1.65.901 3.51 1.378 5.395 1.378h.005c6.243 0 11.32-5.075 11.323-11.318a11.246 11.246 0 0 0-3.293-8.075"
    />
  </svg>
);

const WhatsAppButton = () => {
  const { settings } = useSiteSettings();
  const phoneNumber = settings.whatsapp || "918881843961";
  const message = encodeURIComponent("Hello Dr. Bharti Bansal, I would like to book an appointment.");
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-24 md:bottom-7 right-5 z-50 w-16 h-16 rounded-full flex items-center justify-center shadow-[0_8px_24px_-4px_rgba(37,211,102,0.6)] hover:shadow-[0_12px_32px_-4px_rgba(37,211,102,0.9)] transition-shadow"
      style={{ backgroundColor: "#25D366" }}
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppGlyph />
      <span className="absolute inset-0 rounded-full animate-ping opacity-30" style={{ backgroundColor: "#25D366" }} />
    </motion.a>
  );
};

export default WhatsAppButton;
