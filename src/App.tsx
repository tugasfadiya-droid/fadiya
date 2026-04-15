/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ShoppingBag, 
  Wifi, 
  ShieldCheck, 
  Zap, 
  Menu, 
  X, 
  ArrowRight, 
  Instagram, 
  MessageCircle, 
  Phone,
  Server,
  Cpu,
  Globe
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

const PRODUCTS = [
  {
    id: 1,
    name: "MikroTik hAP ax3",
    description: "Router WiFi 6 terkuat untuk rumah dan kantor kecil.",
    price: "Rp 2.450.000",
    image: "https://picsum.photos/seed/router1/600/400",
    category: "Home Router",
    specs: ["WiFi 6", "Quad-core CPU", "1GB RAM", "2.5G Ethernet"]
  },
  {
    id: 2,
    name: "MikroTik RB5009UG+S+IN",
    description: "Router performa tinggi dengan port 10G SFP+.",
    price: "Rp 3.850.000",
    image: "https://picsum.photos/seed/router2/600/400",
    category: "Professional",
    specs: ["7x Gigabit", "1x 2.5G", "1x 10G SFP+", "USB 3.0"]
  },
  {
    id: 3,
    name: "MikroTik cAP ax",
    description: "Access Point WiFi 6 plafon yang elegan dan minimalis.",
    price: "Rp 1.950.000",
    image: "https://picsum.photos/seed/ap1/600/400",
    category: "Access Point",
    specs: ["WiFi 6", "PoE-in/out", "Dual-band", "Wall/Ceiling mount"]
  },
  {
    id: 4,
    name: "MikroTik CRS310-8G+2S+IN",
    description: "Switch 2.5G Ethernet untuk jaringan masa depan.",
    price: "Rp 3.200.000",
    image: "https://picsum.photos/seed/switch1/600/400",
    category: "Switch",
    specs: ["8x 2.5G", "2x 10G SFP+", "Layer 3 features", "Compact design"]
  }
];

const FEATURES = [
  {
    icon: <Zap className="w-6 h-6 text-rose-500" />,
    title: "Performa Maksimal",
    description: "MikroTik dikenal dengan stabilitas dan performa routing yang tak tertandingi."
  },
  {
    icon: <ShieldCheck className="w-6 h-6 text-rose-500" />,
    title: "Keamanan Terjamin",
    description: "RouterOS menyediakan fitur firewall dan VPN kelas enterprise untuk data Anda."
  },
  {
    icon: <Wifi className="w-6 h-6 text-rose-500" />,
    title: "Koneksi Stabil",
    description: "Teknologi wireless terbaru memastikan jangkauan luas dan minim gangguan."
  }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background selection:bg-rose-100 selection:text-rose-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground shadow-lg shadow-primary/20">
              <Globe className="w-6 h-6" />
            </div>
            <span className="text-2xl font-serif font-bold tracking-tight text-rose-900">Fadya <span className="text-primary">Net</span></span>
          </motion.div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {["Beranda", "Produk", "Tentang", "Kontak"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
              >
                {item}
              </a>
            ))}
            <Button className="rounded-full px-6 shadow-md hover:shadow-lg transition-all">
              Beli Sekarang
            </Button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px] rounded-l-3xl">
                <div className="flex flex-col gap-8 mt-12">
                  <div className="flex items-center gap-2 mb-4">
                    <Globe className="w-8 h-8 text-primary" />
                    <span className="text-2xl font-serif font-bold text-rose-900">Fadya Net</span>
                  </div>
                  <div className="flex flex-col gap-4">
                    {["Beranda", "Produk", "Tentang", "Kontak"].map((item) => (
                      <a 
                        key={item} 
                        href={`#${item.toLowerCase()}`} 
                        onClick={() => setIsMenuOpen(false)}
                        className="text-xl font-medium hover:text-primary transition-colors py-2 border-b border-rose-50"
                      >
                        {item}
                      </a>
                    ))}
                  </div>
                  <Button className="w-full rounded-full mt-4 py-6 text-lg">
                    Hubungi Kami
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="beranda" className="relative overflow-hidden pt-20 pb-32 md:pt-32 md:pb-48">
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-rose-50/50 rounded-l-[100px] hidden lg:block" />
          <motion.div 
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 5, 0]
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute -top-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl" 
          />
          
          <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <Badge variant="secondary" className="mb-6 px-4 py-1 rounded-full text-rose-600 bg-rose-100 border-none font-medium">
                Solusi Jaringan Terpercaya
              </Badge>
              <h1 className="text-5xl md:text-7xl font-serif font-bold leading-[1.1] text-rose-950 mb-6">
                Koneksi Cepat, <br />
                <span className="text-primary italic">Gaya Elegan.</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-10 max-w-lg leading-relaxed">
                Fadya Net menghadirkan perangkat MikroTik original dengan layanan purna jual yang ramah dan profesional. Bangun jaringan impian Anda bersama kami.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="rounded-full px-8 h-14 text-lg shadow-xl shadow-primary/20">
                  Lihat Produk <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button size="lg" variant="outline" className="rounded-full px-8 h-14 text-lg border-rose-200 hover:bg-rose-50">
                  Konsultasi Gratis
                </Button>
              </div>
              
              <div className="mt-12 flex items-center gap-6">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-12 h-12 rounded-full border-4 border-background bg-rose-100 flex items-center justify-center overflow-hidden">
                      <img src={`https://picsum.photos/seed/user${i}/100/100`} alt="User" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-sm font-bold text-rose-950">500+ Pelanggan Puas</p>
                  <p className="text-xs text-muted-foreground">Telah mempercayakan jaringan mereka pada kami.</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 rounded-xl overflow-hidden shadow-2xl shadow-rose-200/50 border-8 border-white">
                <img 
                  src="https://picsum.photos/seed/mikrotik-hero/800/600" 
                  alt="MikroTik Device" 
                  className="w-full h-auto object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              {/* Floating Cards */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-6 -right-6 z-20 bg-white p-4 rounded-2xl shadow-xl border border-rose-50 hidden md:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                    <Zap className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-rose-950">Uptime 99.9%</p>
                    <p className="text-[10px] text-muted-foreground">Sangat Stabil</p>
                  </div>
                </div>
              </motion.div>
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 1 }}
                className="absolute -bottom-6 -left-6 z-20 bg-white p-4 rounded-2xl shadow-xl border border-rose-50 hidden md:block"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center text-rose-600">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-rose-950">Garansi Resmi</p>
                    <p className="text-[10px] text-muted-foreground">1 Tahun Penuh</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-4xl font-serif font-bold text-rose-950 mb-4">Mengapa Memilih MikroTik?</h2>
              <p className="text-muted-foreground">Teknologi jaringan kelas dunia yang kini hadir lebih terjangkau untuk kebutuhan Anda.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {FEATURES.map((feature, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -10 }}
                  className="p-8 rounded-3xl bg-rose-50/30 border border-rose-100 hover:bg-rose-50 hover:shadow-lg transition-all"
                >
                  <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-sm mb-6">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-rose-950 mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section id="produk" className="py-24 bg-rose-50/20">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div className="max-w-xl">
                <h2 className="text-4xl font-serif font-bold text-rose-950 mb-4">Koleksi Perangkat Unggulan</h2>
                <p className="text-muted-foreground">Pilih perangkat yang sesuai dengan skala jaringan Anda, dari rumah hingga kantor besar.</p>
              </div>
              <Button variant="ghost" className="text-primary hover:text-primary hover:bg-rose-100 rounded-full">
                Lihat Semua Produk <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {PRODUCTS.map((product) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <Card className="group h-full rounded-xl overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300">
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        referrerPolicy="no-referrer"
                      />
                      <Badge className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-rose-900 hover:bg-white border-none shadow-sm">
                        {product.category}
                      </Badge>
                    </div>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-xl font-bold text-rose-950 group-hover:text-primary transition-colors">
                        {product.name}
                      </CardTitle>
                      <CardDescription className="line-clamp-2">
                        {product.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="pb-4">
                      <div className="flex flex-wrap gap-2">
                        {product.specs.map((spec, i) => (
                          <span key={i} className="text-[10px] font-medium px-2 py-1 bg-rose-50 text-rose-600 rounded-md">
                            {spec}
                          </span>
                        ))}
                      </div>
                    </CardContent>
                    <CardFooter className="flex items-center justify-between pt-0">
                      <span className="text-lg font-bold text-rose-900">{product.price}</span>
                      <Button size="icon" variant="secondary" className="rounded-full w-10 h-10 bg-rose-100 text-rose-600 hover:bg-primary hover:text-white transition-all">
                        <ShoppingBag className="w-5 h-5" />
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section id="kontak" className="py-24">
          <div className="container mx-auto px-4">
            <div className="relative rounded-[40px] bg-rose-950 overflow-hidden py-16 px-8 md:px-16 text-center">
              {/* Decorative Background */}
              <div className="absolute top-0 left-0 w-full h-full opacity-10">
                <div className="absolute top-0 left-0 w-64 h-64 bg-primary rounded-full blur-[100px]" />
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-primary rounded-full blur-[100px]" />
              </div>
              
              <div className="relative z-10 max-w-3xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Siap Membangun Jaringan yang Lebih Baik?</h2>
                <p className="text-rose-100/80 text-lg mb-10">
                  Tim ahli kami siap membantu Anda memilih perangkat yang tepat dan memberikan panduan instalasi hingga jaringan Anda berjalan sempurna.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Button size="lg" className="rounded-full px-10 h-14 text-lg bg-white text-rose-950 hover:bg-rose-50 shadow-xl">
                    <MessageCircle className="mr-2 w-5 h-5" /> Chat WhatsApp
                  </Button>
                  <Button size="lg" variant="outline" className="rounded-full px-10 h-14 text-lg border-white/20 text-white hover:bg-white/10">
                    <Phone className="mr-2 w-5 h-5" /> Hubungi Kami
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-rose-50/50 pt-20 pb-10 border-t border-rose-100">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <Globe className="w-8 h-8 text-primary" />
                <span className="text-3xl font-serif font-bold text-rose-950 tracking-tight">Fadya <span className="text-primary">Net</span></span>
              </div>
              <p className="text-muted-foreground max-w-md leading-relaxed mb-8">
                Penyedia solusi jaringan MikroTik terpercaya dengan sentuhan pelayanan yang ramah dan profesional. Kami berkomitmen untuk memberikan kualitas terbaik bagi setiap pelanggan.
              </p>
              <div className="flex gap-4">
                {[Instagram, MessageCircle, Phone].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-rose-900 shadow-sm hover:bg-primary hover:text-white transition-all">
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
            
            <div>
              <h4 className="text-lg font-bold text-rose-950 mb-6 font-serif">Tautan Cepat</h4>
              <ul className="space-y-4">
                {["Beranda", "Produk", "Tentang Kami", "Kontak", "Blog"].map((item) => (
                  <li key={item}>
                    <a href="#" className="text-muted-foreground hover:text-primary transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-bold text-rose-950 mb-6 font-serif">Kontak Kami</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3 text-muted-foreground">
                  <Phone className="w-5 h-5 text-primary shrink-0" />
                  <span>+62 812 3456 7890</span>
                </li>
                <li className="flex items-start gap-3 text-muted-foreground">
                  <MessageCircle className="w-5 h-5 text-primary shrink-0" />
                  <span>tugasfadiya@gmail.com</span>
                </li>
                <li className="flex items-start gap-3 text-muted-foreground">
                  <Globe className="w-5 h-5 text-primary shrink-0" />
                  <span>Jakarta, Indonesia</span>
                </li>
              </ul>
            </div>
          </div>
          
          <Separator className="bg-rose-100 mb-8" />
          
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© 2024 Fadya Net. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
