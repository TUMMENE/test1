import React, { useMemo, useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { 
  CalendarDays, CheckCircle2, Heart, MapPin, Shield, Sparkles, Timer, 
  Shirt, ShoppingBag, Briefcase, Smile, X, Send, Bot, User, 
  MessageCircle, Star, Zap, TrendingUp, Award, Camera, Palette,
  Video, Monitor, Users, Clock, Lightbulb, Target, Globe, Mail,
  ChevronRight, Play, Scissors, Ruler, Package, ThumbsUp
} from "lucide-react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";

export default function TumiMenegalliSite() {
  // ========== CONTATTI (NUMERO NASCOSTO) ==========
  const EMAIL = "menegallit@gmail.com";
  
  // WhatsApp link - NUMERO NASCOSTO dal sito
  const getWhatsAppLink = (customMessage = "") => {
    const defaultMessage = "Ciao TUMI! 👋\n\nHo visitato il tuo sito e sono interessata/o ai tuoi servizi.\n\nQuando sei disponibile per parlarne? 😊";
    const message = customMessage || defaultMessage;
    // Numero nascosto nel codice - solo per il link WhatsApp
    return `https://wa.me/41764003589?text=${encodeURIComponent(message)}`;
  };
  
  // Foto professionali e video esempi
  const PROFILE_PHOTO = "/tumi-profile.jpg";
  
  // Video sezione
  const VIDEOS = [
    { type: "mp4", src: "https://cdn.prod.envs.lookiero.tech/usf/videos/intro/grw_NicaOnHP/intro_desktop.mp4", title: "Come funziona" },
    { type: "youtube", id: "HvsGLdXXtK8", start: 165, title: "Storia della Moda – Milano" }
  ];
  const [activeVideo, setActiveVideo] = useState(0);

  // Esempi lavori (singola immagine per card)
  const WORK_EXAMPLES = [
    {
      image: "https://img.wtvideo.com/images/original/13340.jpg",
      title: "Giacca accorciata e slim fit",
      desc: "Modifica professionale su misura"
    },
    {
      image: "https://dexter-cdn01.gruppocdt.ch/ticinonews/stories/historical/1920x1080/149dcb98-4300-4ac1-b341-da6533bba164.jpg",
      title: "Jeans perfettamente adattati",
      desc: "Vestibilità perfetta con aggiustamento vita e lunghezza"
    },
    {
      image: "https://files.synapp.it/1001132/foto/servizi/B/1672154160046_sartoria_donna_B.jpg",
      title: "Vestito su misura",
      desc: "Trasformazione sartoriale completa"
    }
  ];

  // Fashion gallery (immagini locali)
  const fashionImages = [
    "/images/fashion-2.jpg",
    "/images/fashion-1.jpg",
    "/images/fashion-5.jpg",
    "/images/fashion-collage.jpg",
    "/images/fashion-4.jpg",
    "/images/fashion-3.jpg"
  ];

  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { role: "assistant", content: "Ciao! Sono l'assistente AI di TUMI Menegalli. Come posso aiutarti con il tuo stile? 💫" }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef(null);
  
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -100]);

  const services = useMemo(
    () => [
      {
        key: "alterations",
        icon: <Scissors className="h-5 w-5" />,
        title: "Modifiche e Riparazioni Vestiti",
        duration: "Variabile",
        from: "CHF 40",
        bullets: [
          "Orli, accorciamenti, stringature professionali",
          "Adattamenti su misura per vestibilità perfetta",
          "Riparazioni invisibili e restauro capi pregiati",
          "Trasformazioni creative (es. giacca→gilet)",
        ],
        bestFor: "Il servizio più richiesto! Rendi perfetto ogni capo",
        color: "from-emerald-500 to-teal-500",
        modes: ["presenza"],
        popular: true
      },
      {
        key: "guardaroba",
        icon: <Shirt className="h-5 w-5" />,
        title: "Analisi Guardaroba Completa",
        duration: "60–90 min",
        from: "CHF 150",
        bullets: [
          "Revisione completa: cosa tenere, modificare o eliminare",
          "Suggerimenti su modifiche per valorizzare i capi",
          "Creazione abbinamenti facili per ogni occasione",
          "Lista acquisti mirata: solo ciò che manca davvero",
        ],
        bestFor: "Perfetto se hai 'tanto ma niente da mettere'",
        color: "from-purple-500 to-pink-500",
        modes: ["presenza", "video"]
      },
      {
        key: "evento",
        icon: <Briefcase className="h-5 w-5" />,
        title: "Outfit Lavoro & Eventi",
        duration: "45–60 min",
        from: "CHF 120",
        bullets: [
          "3–5 look completi con foto di riferimento",
          "Consigli su eventuali modifiche sartoriali",
          "Alternative se manca un capo specifico",
          "Focus su comfort, contesto e sicurezza",
        ],
        bestFor: "Colloqui, meeting, cerimonie, eventi importanti",
        color: "from-blue-500 to-cyan-500",
        modes: ["presenza", "video"]
      },
      {
        key: "shopping",
        icon: <ShoppingBag className="h-5 w-5" />,
        title: "Personal Shopping + Modifiche",
        duration: "2–3 ore",
        from: "CHF 200",
        bullets: [
          "Shopping guidato con budget chiaro",
          "Capi versatili da modificare su misura",
          "Coordino sarta per aggiustamenti immediati",
          "Mini-capsule perfettamente adattata al tuo corpo",
        ],
        bestFor: "Investimento intelligente: pochi pezzi perfetti",
        color: "from-orange-500 to-red-500",
        modes: ["presenza"]
      },
      {
        key: "fiducia",
        icon: <Smile className="h-5 w-5" />,
        title: "Sessione 'Riparto con Fiducia'",
        duration: "45 min",
        from: "CHF 100",
        bullets: [
          "Consulenza gentile e personalizzata (zero giudizio)",
          "Outfit focalizzati su comfort e sicurezza",
          "Consigli pratici su modifiche che ti valorizzano",
          "Piccoli passi per sentirti meglio ogni giorno",
        ],
        bestFor: "Se oggi ti senti insicura/o e vuoi ripartire",
        color: "from-pink-500 to-rose-500",
        modes: ["presenza", "video"]
      },
      {
        key: "video-consultation",
        icon: <Video className="h-5 w-5" />,
        title: "Consulenza Online (Zoom/Meet)",
        duration: "30–60 min",
        from: "CHF 80",
        bullets: [
          "Comodità assoluta: consulenza da casa tua",
          "Analisi guardaroba live + consigli modifiche",
          "Ti indico sarta di fiducia nella tua zona",
          "Consigli immediati, pratici e personalizzati",
        ],
        bestFor: "Flessibilità massima, ovunque tu sia",
        color: "from-indigo-500 to-purple-500",
        modes: ["video"]
      },
    ],
    []
  );

  const [service, setService] = useState(services[0].key);
  const [consultationType, setConsultationType] = useState("presenza");
  const [place, setPlace] = useState("studio");
  const [platform, setPlatform] = useState("zoom");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const selected = services.find((s) => s.key === service) ?? services[0];

  const messagePreview = useMemo(() => {
    const lines = [
      `Ciao TUMI! 👋`,
      `Vorrei prenotare: ${selected.title}`,
      "",
      consultationType === "video" 
        ? `📹 Modalità: Videocall (${platform === "zoom" ? "Zoom" : "Google Meet"})` 
        : `📍 Luogo: ${place === "studio" ? "In studio (Lugano)" : place === "domicilio" ? "A domicilio" : "Punto d'incontro"}`,
      "",
      date ? `📅 Data: ${date}` : "📅 Data: da concordare",
      time ? `⏰ Orario: ${time}` : "⏰ Orario: da concordare",
      "",
      name ? `👤 Nome: ${name}` : "",
      email ? `✉️ Email: ${email}` : "",
      notes ? `📝 Note: ${notes}` : "",
      "",
      "Grazie! 🌟"
    ].filter(l => l);
    return lines.join("\n");
  }, [selected.title, consultationType, platform, place, date, time, name, email, notes]);

  const whatsappLink = getWhatsAppLink(messagePreview);
  const emailSubject = `Prenotazione: ${selected.title}`;
  const emailLink = `mailto:${EMAIL}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(messagePreview)}`;

  const handleChatSend = async () => {
    if (!chatInput.trim()) return;
    
    const userMessage = { role: "user", content: chatInput };
    setChatMessages(prev => [...prev, userMessage]);
    setChatInput("");
    setIsTyping(true);

    setTimeout(() => {
      const responses = [
        "Fantastico! Oltre alle consulenze, faccio anche modifiche sartoriali. Hai capi che vorresti adattare? ✂️",
        "Il servizio modifiche vestiti è il più richiesto! Posso trasformare i tuoi capi per una vestibilità perfetta 👗",
        "Consulenze in presenza a Lugano o online. E se hai bisogno di aggiustamenti, me ne occupo io! 🎯",
        "Perfetto! Posso aiutarti con stile E con le modifiche sartoriali. Cosa ti interessa di più? 💡",
        "Ottima scelta! Molti clienti combinano consulenza + modifiche per risultati perfetti ✨"
      ];
      
      const response = responses[Math.floor(Math.random() * responses.length)];
      setChatMessages(prev => [...prev, { role: "assistant", content: response }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 text-white overflow-hidden relative">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div 
          className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div 
          className="absolute bottom-20 right-10 w-96 h-96 bg-pink-500/20 rounded-full blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.3, 0.5] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div 
          className="absolute top-1/2 left-1/2 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl"
          style={{ x: mousePosition.x * 0.02, y: mousePosition.y * 0.02 }}
        />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 backdrop-blur-xl bg-slate-950/70 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
          <motion.div 
            className="flex items-center gap-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="relative">
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 grid place-items-center shadow-lg shadow-purple-500/50">
                <Sparkles className="h-6 w-6" />
              </div>
              <motion.div 
                className="absolute -top-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-slate-950"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>
            <div className="leading-tight">
              <div className="font-bold text-xl bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                TUMI Menegalli
              </div>
              <div className="text-xs text-slate-400">Style Consultant • Modifiche Sartoriali • Lugano</div>
            </div>
          </motion.div>
          
          <nav className="hidden md:flex items-center gap-6">
            <a className="text-sm text-slate-300 hover:text-white transition-colors" href="#modifiche">Modifiche</a>
            <a className="text-sm text-slate-300 hover:text-white transition-colors" href="#servizi">Servizi</a>
            <a className="text-sm text-slate-300 hover:text-white transition-colors" href="#esempi">Esempi</a>
            <a className="text-sm text-slate-300 hover:text-white transition-colors" href="#video">Video</a>
            <a className="text-sm text-slate-300 hover:text-white transition-colors" href="#pagamenti">Pagamenti</a>
            <a className="text-sm text-slate-300 hover:text-white transition-colors" href="#prenota">Prenota</a>
          </nav>
          
          <div className="flex items-center gap-3">
            <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }}>
              <Button 
                size="sm"
                className="hidden sm:inline-flex bg-green-500 hover:bg-green-600 text-white shadow-lg shadow-green-500/50 relative"
                asChild
              >
                <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                  <motion.div
                    className="absolute -top-1 -right-1 h-3 w-3 bg-green-400 rounded-full border-2 border-white"
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                  <MessageCircle className="h-4 w-4 mr-2" />
                  WhatsApp
                </a>
              </Button>
            </motion.div>
            <Button 
              className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-lg"
              asChild
            >
              <a href="#prenota">Prenota</a>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative mx-auto max-w-7xl px-4 pt-20 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-6 relative z-10"
          >
            <motion.div 
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-300 backdrop-blur-sm"
              whileHover={{ scale: 1.05 }}
            >
              <Scissors className="h-4 w-4" />
              <span>Consulenza Stile + Modifiche Sartoriali</span>
              <Badge className="bg-green-500/20 text-green-300 border-green-500/30">✂️ Specialità</Badge>
            </motion.div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
              Stile perfetto,{" "}
              <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
                vestibilità su misura
              </span>
            </h1>
            
            <p className="text-slate-300 text-xl max-w-xl leading-relaxed">
              Non solo consulenza d'immagine: <strong className="text-white">modifico e adatto i tuoi vestiti</strong> per 
              una vestibilità perfetta. Ogni capo diventa su misura per te.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 shadow-xl shadow-emerald-500/30 text-lg px-8"
                asChild
              >
                <a href="#modifiche">
                  <Scissors className="h-5 w-5 mr-2" />
                  Modifiche Vestiti
                </a>
              </Button>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button 
                  size="lg" 
                  className="bg-green-500 hover:bg-green-600 text-white text-lg px-8 shadow-xl shadow-green-500/30 relative"
                  asChild
                >
                  <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                    <motion.div
                      className="absolute -top-2 -right-2 h-4 w-4 bg-green-400 rounded-full border-2 border-white"
                      animate={{ scale: [1, 1.4, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    />
                    <MessageCircle className="h-5 w-5 mr-2" />
                    Scrivimi ora
                  </a>
                </Button>
              </motion.div>
            </div>
            
            <div className="flex flex-wrap gap-3 pt-4">
              {[
                { icon: <Scissors />, text: "Modifiche professionali" },
                { icon: <Ruler />, text: "Su misura" },
                { icon: <Shield />, text: "Qualità garantita" },
                { icon: <Heart />, text: "Zero stress" }
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  <Badge variant="secondary" className="gap-2 bg-slate-800/50 text-slate-300 border-slate-700 px-4 py-2">
                    <span className="text-emerald-400">{item.icon}</span>
                    {item.text}
                  </Badge>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{ y: y1 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 blur-3xl rounded-full" />
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
              <img 
                src={PROFILE_PHOTO}
                alt="TUMI Menegalli - Consulente d'immagine"
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <Badge className="bg-emerald-500 text-white border-0 mb-2">
                  <Scissors className="h-3 w-3 mr-1" />
                  Modifiche + Consulenza
                </Badge>
                <div className="text-white font-bold text-2xl">TUMI Menegalli</div>
                <div className="text-slate-200 text-sm">Style Consultant • Lugano</div>
              </div>
            </div>

            <motion.div
              className="absolute -top-6 -right-6 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-2xl p-4 shadow-xl"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <div className="text-2xl font-bold">500+</div>
              <div className="text-xs opacity-90">Capi modificati</div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Servizio Modifiche - SEZIONE PRINCIPALE */}
      <section id="modifiche" className="relative mx-auto max-w-7xl px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-gradient-to-br from-emerald-500/10 to-teal-500/10 backdrop-blur-xl p-8 md:p-12 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-teal-500/5" />
          
          <div className="relative z-10 text-center mb-12">
            <Badge className="mb-4 bg-emerald-500/20 text-emerald-300 border-emerald-500/30">
              <Scissors className="h-3 w-3 mr-1" />
              Servizio Principale
            </Badge>
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">
                Modifiche e Riparazioni
              </span>{" "}
              Professionali
            </h2>
            <p className="text-slate-300 text-lg max-w-3xl mx-auto">
              Il servizio più richiesto! Trasformo i tuoi capi per una vestibilità perfetta. 
              Ogni modifica è studiata per valorizzarti al massimo.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {[
              { icon: <Ruler />, title: "Orli & Accorciamenti", desc: "Pantaloni, gonne, vestiti, maniche" },
              { icon: <Scissors />, title: "Stringature", desc: "Vita, fianchi, spalle, torace" },
              { icon: <Package />, title: "Riparazioni", desc: "Cerniere, bottoni, cuciture, strappi" },
              { icon: <Sparkles />, title: "Trasformazioni", desc: "Giacca→gilet, vestito→gonna" }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.05 }}
              >
                <Card className="h-full rounded-2xl border-white/10 bg-slate-900/50 backdrop-blur-sm">
                  <CardContent className="p-6 text-center">
                    <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-500 grid place-items-center mx-auto mb-4 shadow-lg">
                      {React.cloneElement(item.icon, { className: "h-7 w-7" })}
                    </div>
                    <h3 className="font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-sm text-slate-400">{item.desc}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12 relative z-10">
            <div className="inline-flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 shadow-xl"
                asChild
              >
                <a href={getWhatsAppLink("Ciao! Vorrei info sulle modifiche vestiti. Cosa potete fare? ✂️")} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Chiedi preventivo WhatsApp
                </a>
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-white"
                onClick={() => document.getElementById("esempi")?.scrollIntoView({ behavior: "smooth" })}
              >
                <Camera className="h-5 w-5 mr-2" />
                Vedi esempi prima/dopo
              </Button>
            </div>
            <div className="text-sm text-slate-400 mt-4">
              💰 Prezzi da CHF 40 • ⏱️ Tempi rapidi • ✅ Qualità garantita
            </div>
          </div>
        </motion.div>
      </section>

      {/* Esempi Lavori */}
      <section id="esempi" className="relative mx-auto max-w-7xl px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-emerald-500/20 text-emerald-300 border-emerald-500/30">
            <Camera className="h-3 w-3 mr-1" />
            Esempi
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            I nostri <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">lavori</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Guarda come i capi diventano perfetti con le modifiche giuste
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {WORK_EXAMPLES.map((example, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              whileHover={{ y: -8, scale: 1.02 }}
            >
              <Card className="rounded-3xl border-white/10 bg-slate-900/50 backdrop-blur-xl overflow-hidden group">
                <CardContent className="p-0">
                  <div className="relative overflow-hidden">
                    <img src={example.image} alt={example.title} className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-emerald-500/90 text-white border-0">
                        <Scissors className="h-3 w-3 mr-1" />
                        Modifica
                      </Badge>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-white mb-2">{example.title}</h3>
                    <p className="text-sm text-slate-400">{example.desc}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button 
            size="lg"
            className="bg-green-500 hover:bg-green-600 text-white shadow-xl shadow-green-500/30"
            asChild
          >
            <a href={getWhatsAppLink("Ciao! Ho visto gli esempi di modifiche. Posso inviarti foto dei miei capi? 📸")} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-5 w-5 mr-2" />
              Invia foto dei tuoi capi su WhatsApp
            </a>
          </Button>
        </motion.div>
      </section>

      {/* Video Demo Consulenza */}
      <section id="video" className="relative mx-auto max-w-7xl px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl border border-white/10 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 backdrop-blur-xl p-8 md:p-12 overflow-hidden relative"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5" />
          
          <div className="relative z-10 text-center mb-8">
            <Badge className="mb-4 bg-indigo-500/20 text-indigo-300 border-indigo-500/30">
              <Video className="h-3 w-3 mr-1" />
              Video Esempio
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Come funziona una <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">consulenza</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Guarda un esempio di sessione: analisi stile + consigli modifiche
            </p>
          </div>

          <div className="relative z-10 max-w-4xl mx-auto">
            <div className="flex justify-center gap-3 mb-6">
              {VIDEOS.map((v, idx) => (
                <Button
                  key={idx}
                  variant={activeVideo === idx ? "default" : "outline"}
                  className={activeVideo === idx
                    ? "bg-gradient-to-r from-indigo-500 to-purple-500 text-white"
                    : "border-indigo-500/30 bg-indigo-500/10 text-white hover:bg-indigo-500/20"}
                  onClick={() => setActiveVideo(idx)}
                >
                  <Play className="h-4 w-4 mr-2" />
                  {v.title}
                </Button>
              ))}
            </div>

            <motion.div
              className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-slate-900"
              whileHover={{ scale: 1.01 }}
            >
              {VIDEOS[activeVideo].type === "mp4" ? (
                <div className="aspect-video bg-black">
                  <video
                    key={VIDEOS[activeVideo].src}
                    src={VIDEOS[activeVideo].src}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                  />
                </div>
              ) : (
                <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 relative">
                  <iframe
                    key={VIDEOS[activeVideo].id}
                    src={`https://www.youtube.com/embed/${VIDEOS[activeVideo].id}?start=${VIDEOS[activeVideo].start}&rel=0&modestbranding=1&cc_load_policy=1&cc_lang_pref=en`}
                    title={VIDEOS[activeVideo].title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full"
                    style={{ border: "none" }}
                  />
                </div>
              )}
            </motion.div>

            {VIDEOS[activeVideo].type === "youtube" && (
              <div className="mt-4 p-4 rounded-2xl bg-slate-800/50 border border-white/10">
                <div className="flex items-start gap-3">
                  <Globe className="h-5 w-5 text-indigo-400 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-slate-300 mb-2">
                      <strong className="text-white">IT:</strong> Milano è una delle Big Four della moda internazionale ed è la capitale italiana del fashion. Ma come ha ottenuto questo primato?
                    </p>
                    <p className="text-sm text-slate-400">
                      <strong className="text-slate-300">EN:</strong> Milan is one of the Big Four of international fashion and is the Italian capital of style. But how did it achieve this status?
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
              <Button 
                size="lg"
                className="bg-green-500 hover:bg-green-600 text-white shadow-xl"
                asChild
              >
                <a href={getWhatsAppLink("Ciao! Ho visto il video. Vorrei prenotare una consulenza! 🎥")} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Prenota consulenza
                </a>
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="border-purple-500/30 bg-purple-500/10 hover:bg-purple-500/20 text-white"
                asChild
              >
                <a href="#servizi">
                  <Sparkles className="h-5 w-5 mr-2" />
                  Tutti i servizi
                </a>
              </Button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Tutti i Servizi */}
      <section id="servizi" className="relative mx-auto max-w-7xl px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-purple-500/20 text-purple-300 border-purple-500/30">
            <Palette className="h-3 w-3 mr-1" />
            Tutti i servizi
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Il tuo <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">percorso completo</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Consulenza stile + modifiche sartoriali = outfit perfetti per te
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, idx) => (
            <motion.div
              key={s.key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group relative"
            >
              {s.popular && (
                <div className="absolute -top-3 -right-3 z-10">
                  <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-0 shadow-lg">
                    <Star className="h-3 w-3 mr-1 fill-white" />
                    Più richiesto
                  </Badge>
                </div>
              )}
              <Card className="h-full rounded-3xl border-white/10 bg-slate-900/50 backdrop-blur-xl overflow-hidden relative">
                <div className={`absolute inset-0 bg-gradient-to-br ${s.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                <CardContent className="p-6 space-y-4 relative z-10">
                  <div className="flex items-center justify-between">
                    <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${s.color} grid place-items-center shadow-lg`}>
                      {s.icon}
                    </div>
                    <div className="flex gap-2 flex-wrap justify-end">
                      {s.modes.includes("presenza") && (
                        <Badge className="bg-slate-800/50 text-slate-300 border-slate-700">
                          <MapPin className="h-3 w-3 mr-1" />
                          Lugano
                        </Badge>
                      )}
                      {s.modes.includes("video") && (
                        <Badge className="bg-indigo-500/20 text-indigo-300 border-indigo-500/30">
                          <Video className="h-3 w-3 mr-1" />
                          Online
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1">{s.title}</h3>
                    <div className="flex items-center gap-2 text-sm text-slate-400">
                      <Clock className="h-3 w-3" />
                      {s.duration}
                    </div>
                  </div>
                  
                  <p className="text-sm text-slate-400">{s.bestFor}</p>
                  
                  <ul className="space-y-2">
                    {s.bullets.map((b, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-300">
                        <CheckCircle2 className="h-4 w-4 mt-0.5 text-green-400 flex-shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="pt-4 border-t border-white/10">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <div className="text-xs text-slate-400">A partire da</div>
                        <div className="text-2xl font-bold text-white">{s.from}</div>
                      </div>
                      <TrendingUp className="h-5 w-5 text-green-400" />
                    </div>
                    <Button 
                      className={`w-full bg-gradient-to-r ${s.color} hover:opacity-90`}
                      onClick={() => {
                        setService(s.key);
                        document.getElementById("prenota")?.scrollIntoView({ behavior: "smooth" });
                      }}
                    >
                      Prenota ora
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Gallery Fashion */}
      <section id="gallery" className="relative mx-auto max-w-7xl px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-pink-500/20 text-pink-300 border-pink-500/30">
            <Camera className="h-3 w-3 mr-1" />
            Ispirazione
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Il tuo <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">stile</span> ti aspetta
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {fashionImages.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="relative group cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-purple-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl z-10" />
              <img 
                src={img} 
                alt={`Style ${idx + 1}`}
                className="w-full h-80 object-cover rounded-2xl border border-white/10 shadow-xl"
              />
              <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                <Badge className="bg-white/20 backdrop-blur-sm text-white border-0">
                  <Sparkles className="h-3 w-3 mr-1" />
                  Look #{idx + 1}
                </Badge>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pagamenti */}
      <section id="pagamenti" className="relative mx-auto max-w-7xl px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-teal-500/20 text-teal-300 border-teal-500/30">
            <Shield className="h-3 w-3 mr-1" />
            Pagamenti
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Metodi di <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">pagamento</span>
          </h2>
        </motion.div>

        <Card className="rounded-3xl border-white/10 bg-slate-900/50 backdrop-blur-xl overflow-hidden">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10 bg-slate-800/50">
                    <th className="text-left p-4 text-sm font-semibold text-slate-300">Situazione</th>
                    <th className="text-left p-4 text-sm font-semibold text-slate-300">Metodo consigliato</th>
                    <th className="text-left p-4 text-sm font-semibold text-slate-300">Cosa ti serve</th>
                    <th className="text-left p-4 text-sm font-semibold text-slate-300"></th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { situation: "Cliente in Studio", method: "TWINT o Contanti", need: "QR-Code esposto o ricevuta", message: "Ciao! Vorrei pagare la consulenza in studio. Come funziona? 💳" },
                    { situation: "Cliente Svizzero Online", method: "TWINT o Fattura", need: "Link di pagamento", message: "Ciao! Vorrei pagare online. Posso avere il link TWINT? 📱" },
                    { situation: "Cliente Internazionale", method: "Carta / PayPal / Crypto", need: "Link di pagamento o fattura", message: "Hi! I'd like to pay for the consultation. Can I get an invoice? 🌍" }
                  ].map((row, i) => (
                    <tr key={i} className="border-b border-white/10 last:border-0">
                      <td className="p-4 text-white font-medium">{row.situation}</td>
                      <td className="p-4 text-slate-300">{row.method}</td>
                      <td className="p-4 text-slate-400">{row.need}</td>
                      <td className="p-4">
                        <Button
                          size="sm"
                          className="bg-green-500 hover:bg-green-600 text-white"
                          asChild
                        >
                          <a href={getWhatsAppLink(row.message)} target="_blank" rel="noopener noreferrer">
                            <MessageCircle className="h-3 w-3 mr-1" />
                            Richiedi
                          </a>
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Booking */}
      <section id="prenota" className="relative mx-auto max-w-7xl px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <Badge className="mb-4 bg-pink-500/20 text-pink-300 border-pink-500/30">
            <CalendarDays className="h-3 w-3 mr-1" />
            Prenota
          </Badge>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Inizia <span className="bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">oggi</span>
          </h2>
          <p className="text-slate-400 text-lg">
            Compila e invia via WhatsApp. Ti rispondo entro 24h!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <Card className="rounded-3xl border-white/10 bg-slate-900/50 backdrop-blur-xl shadow-2xl">
            <CardHeader>
              <CardTitle className="text-white text-2xl">Prenota ora</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label className="text-slate-300">Modalità</Label>
                <Tabs value={consultationType} onValueChange={setConsultationType}>
                  <TabsList className="grid w-full grid-cols-2 bg-slate-800/50">
                    <TabsTrigger value="presenza">
                      <MapPin className="h-4 w-4 mr-2" />
                      Presenza
                    </TabsTrigger>
                    <TabsTrigger value="video">
                      <Video className="h-4 w-4 mr-2" />
                      Online
                    </TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">Servizio</Label>
                  <Select value={service} onValueChange={setService}>
                    <SelectTrigger className="rounded-2xl bg-slate-800/50 border-white/10 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {services
                        .filter(s => consultationType === "video" ? s.modes.includes("video") : s.modes.includes("presenza"))
                        .map((s) => (
                          <SelectItem key={s.key} value={s.key}>{s.title}</SelectItem>
                        ))}
                    </SelectContent>
                  </Select>
                </div>
                
                {consultationType === "presenza" && (
                  <div className="space-y-2">
                    <Label className="text-slate-300">Luogo</Label>
                    <Select value={place} onValueChange={setPlace}>
                      <SelectTrigger className="rounded-2xl bg-slate-800/50 border-white/10 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="studio">In studio (Lugano)</SelectItem>
                        <SelectItem value="domicilio">A domicilio</SelectItem>
                        <SelectItem value="incontro">Punto d'incontro</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {consultationType === "video" && (
                  <div className="space-y-2">
                    <Label className="text-slate-300">Piattaforma</Label>
                    <Select value={platform} onValueChange={setPlatform}>
                      <SelectTrigger className="rounded-2xl bg-slate-800/50 border-white/10 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="zoom">Zoom</SelectItem>
                        <SelectItem value="meet">Google Meet</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">Data</Label>
                  <Input 
                    type="date" 
                    value={date} 
                    onChange={(e) => setDate(e.target.value)}
                    className="rounded-2xl bg-slate-800/50 border-white/10 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">Orario</Label>
                  <Select value={time} onValueChange={setTime}>
                    <SelectTrigger className="rounded-2xl bg-slate-800/50 border-white/10 text-white">
                      <SelectValue placeholder="Seleziona" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="09:00">09:00</SelectItem>
                      <SelectItem value="10:30">10:30</SelectItem>
                      <SelectItem value="14:00">14:00</SelectItem>
                      <SelectItem value="16:00">16:00</SelectItem>
                      <SelectItem value="18:00">18:00</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label className="text-slate-300">Nome</Label>
                  <Input 
                    value={name} 
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Il tuo nome"
                    className="rounded-2xl bg-slate-800/50 border-white/10 text-white placeholder:text-slate-500"
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-slate-300">Email</Label>
                  <Input 
                    type="email"
                    value={email} 
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nome@email.com"
                    className="rounded-2xl bg-slate-800/50 border-white/10 text-white placeholder:text-slate-500"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label className="text-slate-300">Note</Label>
                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Es. Ho una giacca da accorciare, preferisco copertura braccia..."
                  className="rounded-2xl bg-slate-800/50 border-white/10 text-white placeholder:text-slate-500 min-h-[120px]"
                />
              </div>

              <div className="flex flex-col gap-3">
                <Button 
                  size="lg" 
                  className="rounded-2xl bg-green-500 hover:bg-green-600 text-white text-lg shadow-xl relative"
                  asChild
                >
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                    <motion.div
                      className="absolute -top-2 -right-2 bg-white rounded-full p-1"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <div className="h-3 w-3 bg-green-400 rounded-full" />
                    </motion.div>
                    <MessageCircle className="h-5 w-5 mr-2" />
                    💬 Invia via WhatsApp
                  </a>
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  className="rounded-2xl border-purple-500/30 bg-purple-500/10 hover:bg-purple-500/20 text-white text-lg"
                  asChild
                >
                  <a href={emailLink}>
                    <Mail className="h-5 w-5 mr-2" />
                    📧 Invia via Email
                  </a>
                </Button>
              </div>

              <div className="text-xs text-slate-400 text-center space-y-1">
                <div>✅ Risposta entro 24h</div>
                <div>🔒 Privacy garantita • Contatto solo via messaggio</div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-6">
            <Card className="rounded-3xl border-white/10 bg-slate-900/50 backdrop-blur-xl shadow-2xl">
              <CardHeader>
                <CardTitle className="text-white">Riepilogo</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${selected.color} grid place-items-center flex-shrink-0`}>
                    {selected.icon}
                  </div>
                  <div>
                    <div className="font-bold text-white text-lg">{selected.title}</div>
                    <div className="text-sm text-slate-400">{selected.duration} • {selected.from}</div>
                  </div>
                </div>
                
                <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20">
                  <div className="flex items-center gap-2 mb-2 text-purple-300 font-medium">
                    <MessageCircle className="h-4 w-4" />
                    Anteprima messaggio
                  </div>
                  <pre className="text-xs text-slate-300 whitespace-pre-wrap font-mono">
                    {messagePreview}
                  </pre>
                </div>

                <div className="flex items-center gap-3 p-4 rounded-2xl bg-green-500/10 border border-green-500/20">
                  <div className="h-10 w-10 rounded-full bg-green-500/20 grid place-items-center">
                    <MessageCircle className="h-5 w-5 text-green-400" />
                  </div>
                  <div className="text-sm">
                    <div className="font-medium text-white">Contatto WhatsApp</div>
                    <div className="text-slate-400">Email: {EMAIL}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border-white/10 bg-gradient-to-br from-pink-500/10 to-purple-500/10 backdrop-blur-xl shadow-2xl border-pink-500/20">
              <CardContent className="p-6 space-y-3">
                <div className="flex items-center gap-3">
                  <Heart className="h-6 w-6 text-pink-400" />
                  <div className="font-bold text-white text-lg">Il mio impegno</div>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Ogni capo modificato, ogni outfit consigliato è studiato per farti sentire 
                  sicura/o, valorizzata/o e perfettamente a tuo agio.
                </p>
                <div className="flex gap-2 pt-2">
                  <Badge className="bg-pink-500/20 text-pink-300 border-pink-500/30">💖 Zero giudizio</Badge>
                  <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">✂️ Su misura</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative border-t border-white/10 bg-slate-950/50 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 grid place-items-center">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <div className="font-bold text-white">TUMI Menegalli</div>
                  <div className="text-xs text-slate-400">Style + Modifiche</div>
                </div>
              </div>
              <p className="text-sm text-slate-400">
                Consulenza d'immagine e modifiche sartoriali professionali a Lugano.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-3">Servizi</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#modifiche" className="hover:text-white transition-colors">Modifiche vestiti</a></li>
                <li><a href="#servizi" className="hover:text-white transition-colors">Consulenza stile</a></li>
                <li><a href="#servizi" className="hover:text-white transition-colors">Personal shopping</a></li>
                <li><a href="#servizi" className="hover:text-white transition-colors">Online</a></li>
                <li><a href="#pagamenti" className="hover:text-white transition-colors">Pagamenti</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-3">Info</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li><a href="#esempi" className="hover:text-white transition-colors">Esempi prima/dopo</a></li>
                <li><a href="#video" className="hover:text-white transition-colors">Video</a></li>
                <li><a href="#gallery" className="hover:text-white transition-colors">Gallery</a></li>
                <li><a href="#prenota" className="hover:text-white transition-colors">Prenota</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-3">Contatti</h3>
              <ul className="space-y-2 text-sm text-slate-400">
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Lugano, Ticino
                </li>
                <li className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp disponibile
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  {EMAIL}
                </li>
              </ul>
            </div>
          </div>

          <Separator className="bg-white/10 mb-8" />

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-slate-400">
            <div>© {new Date().getFullYear()} TUMI Menegalli. Tutti i diritti riservati.</div>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white">Privacy</a>
              <a href="#" className="hover:text-white">Termini</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 1 }}
        className="fixed bottom-24 left-6 z-50"
      >
        <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
          <Button
            size="lg"
            className="h-16 w-16 rounded-full bg-green-500 hover:bg-green-600 shadow-2xl shadow-green-500/50 relative"
            asChild
          >
            <a href={getWhatsAppLink()} target="_blank" rel="noopener noreferrer">
              <MessageCircle className="h-7 w-7" />
              <motion.div
                className="absolute -top-1 -right-1 h-5 w-5 bg-white rounded-full border-2 border-green-500 flex items-center justify-center"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <div className="h-2.5 w-2.5 bg-green-400 rounded-full" />
              </motion.div>
            </a>
          </Button>
        </motion.div>
        <motion.div
          className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap bg-green-500 text-white px-3 py-1 rounded-full text-xs font-medium shadow-lg"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
        >
          🟢 Scrivimi ora
        </motion.div>
      </motion.div>

      {/* AI Chat */}
      <AnimatePresence>
        {chatOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-3rem)] z-50"
          >
            <Card className="rounded-3xl border-white/10 bg-slate-900/95 backdrop-blur-xl shadow-2xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-purple-500 to-pink-500 p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-white/20 grid place-items-center">
                      <Bot className="h-6 w-6" />
                    </div>
                    <div>
                      <div className="font-bold text-white">Assistente AI</div>
                      <div className="text-xs text-white/80">Online</div>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setChatOpen(false)}
                    className="h-8 w-8 p-0 text-white hover:bg-white/20"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>

              <CardContent className="p-0">
                <div className="h-96 overflow-y-auto p-4 space-y-4">
                  {chatMessages.map((msg, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                    >
                      <div className={`h-8 w-8 rounded-full flex-shrink-0 grid place-items-center ${
                        msg.role === "assistant" 
                          ? "bg-gradient-to-br from-purple-500 to-pink-500" 
                          : "bg-slate-700"
                      }`}>
                        {msg.role === "assistant" ? <Bot className="h-4 w-4" /> : <User className="h-4 w-4" />}
                      </div>
                      <div className={`rounded-2xl p-3 max-w-[80%] ${
                        msg.role === "assistant"
                          ? "bg-slate-800 text-slate-100"
                          : "bg-gradient-to-r from-purple-500 to-pink-500 text-white"
                      }`}>
                        <div className="text-sm">{msg.content}</div>
                      </div>
                    </motion.div>
                  ))}
                  
                  {isTyping && (
                    <div className="flex gap-3">
                      <div className="h-8 w-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 grid place-items-center">
                        <Bot className="h-4 w-4" />
                      </div>
                      <div className="rounded-2xl p-3 bg-slate-800">
                        <div className="flex gap-1">
                          {[0, 0.2, 0.4].map((delay, i) => (
                            <motion.div
                              key={i}
                              className="h-2 w-2 bg-slate-400 rounded-full"
                              animate={{ y: [0, -5, 0] }}
                              transition={{ duration: 0.6, repeat: Infinity, delay }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                <div className="p-4 border-t border-white/10">
                  <div className="flex gap-2">
                    <Input
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleChatSend()}
                      placeholder="Scrivi..."
                      className="rounded-2xl bg-slate-800 border-white/10 text-white placeholder:text-slate-500"
                    />
                    <Button
                      onClick={handleChatSend}
                      className="rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500"
                    >
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Chat Button */}
      {!chatOpen && (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="fixed bottom-6 right-6 z-50"
        >
          <Button
            size="lg"
            onClick={() => setChatOpen(true)}
            className="h-16 w-16 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 shadow-2xl"
          >
            <motion.div animate={{ rotate: [0, 10, -10, 0] }} transition={{ duration: 2, repeat: Infinity }}>
              <Bot className="h-7 w-7" />
            </motion.div>
          </Button>
          <motion.div
            className="absolute -top-2 -right-2 h-5 w-5 bg-green-400 rounded-full border-2 border-slate-950"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      )}
    </div>
  );
}
