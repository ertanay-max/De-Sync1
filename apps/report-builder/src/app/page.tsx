export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-primary-foreground" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 17H7v-7h2v7zm8-7h-2v7h2v-7zm-3 6h-2V7h2v9zm3-13H7c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">Reporter Artsistem</h1>
                <p className="text-sm text-muted-foreground">Türkçe İş Raporlama Sistemi</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <div className="px-3 py-1 bg-accent text-accent-foreground rounded-full text-sm">
                Agent-First Architecture
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-background to-accent/20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-5xl font-bold text-foreground mb-6">
            Modern Türkçe İş
            <span className="text-primary"> Raporlama</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            10 uzman agent ile desteklenen güçlü raporlama platformu. 
            Gerçek zamanlı veri entegrasyonu ve profesyonel rapor oluşturma.
          </p>
          <div className="flex justify-center space-x-4">
            <button className="px-8 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity">
              Raporlama Başlat
            </button>
            <button className="px-8 py-3 border border-border text-foreground rounded-lg hover:bg-accent transition-colors">
              Demo İzle
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <h3 className="text-3xl font-bold text-center text-foreground mb-12">Özellikler</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-background rounded-lg border">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-foreground mb-2">Agent-First Mimari</h4>
              <p className="text-muted-foreground">10 uzman AI agent ile otomatik geliştirme ve optimizasyon</p>
            </div>
            
            <div className="text-center p-6 bg-background rounded-lg border">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-foreground mb-2">Profesyonel Raporlar</h4>
              <p className="text-muted-foreground">PDF/Excel export, Türkçe formatlar ve modern tasarım</p>
            </div>
            
            <div className="text-center p-6 bg-background rounded-lg border">
              <div className="w-12 h-12 bg-primary/10 text-primary rounded-lg flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M3.5 18.49l6-6.01 4 4L22 6.92l-1.41-1.41-7.09 7.97-4-4L2 16.99z"/>
                </svg>
              </div>
              <h4 className="text-xl font-semibold text-foreground mb-2">Gerçek Zamanlı Veri</h4>
              <p className="text-muted-foreground">External API entegrasyonu ve canlı veri akışı</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t bg-card">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground">
            © 2025 Reporter Artsistem. Turkish Business Reporting System with Agent-First Architecture.
          </p>
        </div>
      </footer>
    </div>
  );
}
