import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FlierPopup() {
  const [flier, setFlier] = useState<string | null>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const fetchFlier = async () => {
      const { data } = await supabase.from('settings').select('value').eq('key', 'flier_url').single();
      if (data && data.value) {
        // Check if they already closed it this session
        const hasSeen = sessionStorage.getItem('hasSeenFlier');
        if (!hasSeen) {
          setFlier(data.value);
          setShow(true);
        }
      }
    };
    fetchFlier();
  }, []);

  const closePopup = () => {
    setShow(false);
    sessionStorage.setItem('hasSeenFlier', 'true');
  };

  return (
    <AnimatePresence>
      {show && flier && (
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
        >
          <motion.div 
            initial={{ scale: 0.9, y: 20 }} 
            animate={{ scale: 1, y: 0 }} 
            className="relative max-w-lg w-full rounded-2xl overflow-hidden shadow-2xl"
          >
            <button onClick={closePopup} className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full hover:bg-black/70 backdrop-blur-md z-10">
              <X className="w-5 h-5" />
            </button>
            <img src={flier} alt="Promo Flier" className="w-full h-auto object-cover" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}