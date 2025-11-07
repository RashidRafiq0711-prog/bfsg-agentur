import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AlertTriangle, CheckCircle2, Shield, Zap, Clock, Euro } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement lead submission logic
    toast.success("Vielen Dank! Wir melden uns innerhalb von 24 Stunden bei Ihnen.");
    setFormData({ name: "", email: "", company: "", message: "" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-slate-50 to-white">
      {/* Hero Section */}
      <section className="container py-20 md:py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-red-50 text-red-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <AlertTriangle className="w-4 h-4" />
              BFSG-Deadline: 28. Juni 2025
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              BFSG-konform in <span className="text-blue-600">2 Wochen</span> – automatisiert durch KI
            </h1>
            <p className="text-xl text-slate-600 mb-8">
              Vermeiden Sie Bußgelder bis zu 100.000 €. Unsere KI macht Ihre Website automatisch barrierefrei – 
              schnell, zuverlässig und DSGVO-konform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-lg" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                Jetzt kostenlose Analyse starten
              </Button>
              <Button size="lg" variant="outline" className="text-lg">
                Mehr erfahren
              </Button>
            </div>
            <div className="mt-8 flex items-center gap-6 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span>Keine Vorkenntnisse nötig</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-600" />
                <span>100% DSGVO-konform</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white shadow-2xl">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-semibold">BFSG-Compliance</div>
                    <div className="text-sm text-white/80">Vollautomatisch</div>
                  </div>
                </div>
                <div className="h-px bg-white/20"></div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-white/80">Alt-Texte generiert</span>
                    <span className="font-semibold">✓ 847</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/80">Kontraste optimiert</span>
                    <span className="font-semibold">✓ 234</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/80">Navigation verbessert</span>
                    <span className="font-semibold">✓ 56</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="bg-slate-100 py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">
              Das Problem: BFSG-Compliance ist komplex
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Seit dem 28. Juni 2025 müssen alle digitalen Angebote barrierefrei sein. 
              Die meisten KMU wissen nicht, wo sie anfangen sollen.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <CardHeader>
                <AlertTriangle className="w-12 h-12 text-red-600 mb-4" />
                <CardTitle>Hohe Bußgelder</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Verstöße gegen das BFSG können mit Bußgeldern bis zu 100.000 € geahndet werden.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Clock className="w-12 h-12 text-orange-600 mb-4" />
                <CardTitle>Zeitaufwand</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Manuelle Umsetzung kann Monate dauern und erfordert spezialisierte Entwickler.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Euro className="w-12 h-12 text-yellow-600 mb-4" />
                <CardTitle>Hohe Kosten</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Traditionelle Agenturen berechnen 10.000–50.000 € für die vollständige Umsetzung.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">
              Die Lösung: KI-gestützte Automatisierung
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Unsere KI analysiert Ihre Website, identifiziert Compliance-Lücken und setzt alle notwendigen 
              Maßnahmen automatisch um – in nur 2 Wochen.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-blue-200 bg-blue-50">
              <CardHeader>
                <Zap className="w-12 h-12 text-blue-600 mb-4" />
                <CardTitle>Schnell</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  BFSG-konform in 2–4 Wochen statt Monaten. Automatisierte Analyse und Umsetzung.
                </p>
              </CardContent>
            </Card>
            <Card className="border-green-200 bg-green-50">
              <CardHeader>
                <CheckCircle2 className="w-12 h-12 text-green-600 mb-4" />
                <CardTitle>Zuverlässig</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  100% WCAG 2.2 Level AA konform. Kontinuierliches Monitoring und automatische Updates.
                </p>
              </CardContent>
            </Card>
            <Card className="border-purple-200 bg-purple-50">
              <CardHeader>
                <Euro className="w-12 h-12 text-purple-600 mb-4" />
                <CardTitle>Günstig</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-600">
                  Ab 1.500 € statt 10.000–50.000 €. Transparente Preise ohne versteckte Kosten.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="bg-slate-100 py-20">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">
              Transparente Preise
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Wählen Sie das Paket, das zu Ihrem Unternehmen passt.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-2xl">BFSG-Starter</CardTitle>
                <CardDescription>Einmalige Umsetzung</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="text-4xl font-bold text-slate-900">1.500 €</div>
                  <div className="text-slate-600">einmalig</div>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Vollständige BFSG-Compliance-Analyse</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Automatische Implementierung aller Maßnahmen</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>WCAG 2.2 Level AA Zertifizierung</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Compliance-Report für Behörden</span>
                  </li>
                </ul>
                <Button className="w-full" size="lg" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                  Jetzt starten
                </Button>
              </CardContent>
            </Card>
            <Card className="border-2 border-blue-600 relative">
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                Empfohlen
              </div>
              <CardHeader>
                <CardTitle className="text-2xl">BFSG-Premium</CardTitle>
                <CardDescription>Kontinuierliche Überwachung</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <div className="text-4xl font-bold text-slate-900">2.500 €</div>
                  <div className="text-slate-600">einmalig + 299 €/Monat</div>
                </div>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Alle Leistungen aus BFSG-Starter</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Kontinuierliches Monitoring & Updates</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Automatische Anpassung bei Gesetzesänderungen</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span>Prioritäts-Support</span>
                  </li>
                </ul>
                <Button className="w-full" size="lg" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                  Jetzt starten
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="py-20">
        <div className="container max-w-2xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4">
              Kostenlose BFSG-Analyse anfordern
            </h2>
            <p className="text-xl text-slate-600">
              Wir analysieren Ihre Website und erstellen einen individuellen Compliance-Plan – kostenlos und unverbindlich.
            </p>
          </div>
          <Card>
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Name *</Label>
                  <Input
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Max Mustermann"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">E-Mail *</Label>
                  <Input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="max@unternehmen.de"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Unternehmen *</Label>
                  <Input
                    id="company"
                    required
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    placeholder="Mustermann GmbH"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="message">Nachricht (optional)</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Erzählen Sie uns mehr über Ihr Projekt..."
                    rows={4}
                  />
                </div>
                <Button type="submit" size="lg" className="w-full">
                  Kostenlose Analyse anfordern
                </Button>
                <p className="text-sm text-slate-500 text-center">
                  Wir melden uns innerhalb von 24 Stunden bei Ihnen.
                </p>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">BFSG-Ready KI-Agentur</h3>
              <p className="text-slate-400">
                Automatisierte BFSG-Compliance für KMU im DACH-Raum.
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Kontakt</h3>
              <p className="text-slate-400">
                E-Mail: kontakt@bfsg-ready.de<br />
                Telefon: +49 (0) 123 456789
              </p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Rechtliches</h3>
              <div className="space-y-2">
                <a href="#" className="block text-slate-400 hover:text-white transition-colors">Impressum</a>
                <a href="#" className="block text-slate-400 hover:text-white transition-colors">Datenschutz</a>
                <a href="#" className="block text-slate-400 hover:text-white transition-colors">AGB</a>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
            <p>&copy; 2025 BFSG-Ready KI-Agentur. Alle Rechte vorbehalten.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

