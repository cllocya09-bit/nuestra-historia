import React, { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { 
  QrCode, 
  Download, 
  Printer, 
  ExternalLink, 
  X, 
  Check, 
  Copy, 
  FileText, 
  Image as ImageIcon, 
  Music as MusicIcon, 
  Globe, 
  Terminal, 
  Sparkles 
} from 'lucide-react';

interface QrGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const QrGeneratorModal: React.FC<QrGeneratorModalProps> = ({ isOpen, onClose }) => {
  const [url, setUrl] = useState('https://mi-historia-especial.vercel.app');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'qr' | 'card' | 'guide'>('qr');
  const [qrColor, setQrColor] = useState<'dark' | 'gold' | 'classic'>('gold');

  // Auto-detect current live URL if in browser
  useEffect(() => {
    if (window.location.origin && !window.location.origin.includes('localhost')) {
      setUrl(window.location.href.split('?')[0]);
    }
  }, []);

  useEffect(() => {
    generateQR();
  }, [url, qrColor]);

  const generateQR = async () => {
    try {
      let darkColor = '#0b0c10';
      let lightColor = '#ffffff';

      if (qrColor === 'gold') {
        darkColor = '#8c6b38';
        lightColor = '#fcfbf9';
      } else if (qrColor === 'dark') {
        darkColor = '#12131b';
        lightColor = '#f4f1ea';
      }

      const dataUrl = await QRCode.toDataURL(url || 'https://nuestra-historia.com', {
        width: 1024, // Ultra high resolution for printing
        margin: 2,
        color: {
          dark: darkColor,
          light: lightColor,
        },
        errorCorrectionLevel: 'H'
      });
      setQrDataUrl(dataUrl);
    } catch (err) {
      console.error('Error generating QR', err);
    }
  };

  const handleCopyUrl = () => {
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = 'codigo-qr-nuestra-historia-hd.png';
    link.click();
  };

  const handlePrint = () => {
    window.print();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl my-8 bg-[#0f1017] border border-[#c5a880]/30 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#13141f]">
          <div className="flex items-center gap-2.5 text-[#c5a880]">
            <QrCode className="w-5 h-5" />
            <h3 className="font-serif text-lg text-[#f4f1ea] font-normal">
              Generador de Código QR & Guía de Publicación
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#9d988e] hover:text-white rounded-lg hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-white/10 bg-[#0b0c10] px-6">
          <button
            onClick={() => setActiveTab('qr')}
            className={`py-3 px-4 text-xs font-medium uppercase tracking-wider border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'qr'
                ? 'border-[#c5a880] text-[#c5a880]'
                : 'border-transparent text-[#8d887e] hover:text-[#d0ccc4]'
            }`}
          >
            <QrCode className="w-4 h-4" />
            Código QR HD
          </button>
          <button
            onClick={() => setActiveTab('card')}
            className={`py-3 px-4 text-xs font-medium uppercase tracking-wider border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'card'
                ? 'border-[#c5a880] text-[#c5a880]'
                : 'border-transparent text-[#8d887e] hover:text-[#d0ccc4]'
            }`}
          >
            <Printer className="w-4 h-4" />
            Tarjeta Imprimible
          </button>
          <button
            onClick={() => setActiveTab('guide')}
            className={`py-3 px-4 text-xs font-medium uppercase tracking-wider border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'guide'
                ? 'border-[#c5a880] text-[#c5a880]'
                : 'border-transparent text-[#8d887e] hover:text-[#d0ccc4]'
            }`}
          >
            <FileText className="w-4 h-4" />
            Guía de Configuración
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-sm text-[#cac5ba]">
          {/* TAB 1: QR CODE GENERATOR */}
          {activeTab === 'qr' && (
            <div className="space-y-6">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#c5a880] mb-2 font-medium">
                  URL destino de tu página web (Hosting final)
                </label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="https://nuestra-historia.vercel.app"
                    className="flex-1 bg-[#161722] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-[#f0ede6] focus:outline-hidden focus:border-[#c5a880] transition-colors"
                  />
                  <button
                    onClick={handleCopyUrl}
                    className="px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-[#eae6dd] flex items-center gap-1.5 transition-colors"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                    {copied ? 'Copiado' : 'Copiar'}
                  </button>
                </div>
                <p className="text-[11px] text-[#8d887e] mt-1.5">
                  Reemplaza esta URL con el enlace donde publiques tu página (por ejemplo en Vercel, Netlify o GitHub Pages).
                </p>
              </div>

              {/* Style options */}
              <div className="flex items-center gap-3">
                <span className="text-xs text-[#a09a8e]">Estilo del QR:</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => setQrColor('gold')}
                    className={`px-3 py-1 text-xs rounded-lg border ${
                      qrColor === 'gold' ? 'border-[#c5a880] bg-[#c5a880]/15 text-[#c5a880]' : 'border-white/10 text-[#888]'
                    }`}
                  >
                    Dorado cálido
                  </button>
                  <button
                    onClick={() => setQrColor('dark')}
                    className={`px-3 py-1 text-xs rounded-lg border ${
                      qrColor === 'dark' ? 'border-[#c5a880] bg-[#c5a880]/15 text-[#c5a880]' : 'border-white/10 text-[#888]'
                    }`}
                  >
                    Grafito elegante
                  </button>
                  <button
                    onClick={() => setQrColor('classic')}
                    className={`px-3 py-1 text-xs rounded-lg border ${
                      qrColor === 'classic' ? 'border-[#c5a880] bg-[#c5a880]/15 text-[#c5a880]' : 'border-white/10 text-[#888]'
                    }`}
                  >
                    Blanco y Negro clásico
                  </button>
                </div>
              </div>

              {/* QR Preview Display */}
              <div className="flex flex-col sm:flex-row items-center gap-6 p-6 rounded-2xl bg-[#090a0f] border border-white/5">
                <div className="relative p-4 rounded-xl bg-white shadow-xl">
                  {qrDataUrl ? (
                    <img src={qrDataUrl} alt="Código QR" className="w-44 h-44 object-contain" />
                  ) : (
                    <div className="w-44 h-44 flex items-center justify-center text-neutral-400">
                      Generando...
                    </div>
                  )}
                </div>

                <div className="flex-1 space-y-3 text-center sm:text-left">
                  <h4 className="font-serif text-base text-[#f0ede6]">
                    Listo para imprimir o enviar
                  </h4>
                  <p className="text-xs text-[#a09a8e] leading-relaxed">
                    Este código QR se generó en resolución HD (1024x1024 px). Tiene calidad perfecta para imprimirlo en papel fotográfico, colocarlo en un sobre o entregarlo en persona.
                  </p>
                  
                  <div className="flex flex-wrap gap-2.5 pt-2 justify-center sm:justify-start">
                    <button
                      onClick={handleDownload}
                      className="px-4 py-2 rounded-xl bg-[#c5a880] hover:bg-[#dfc49e] text-[#0b0c10] font-medium text-xs flex items-center gap-2 shadow-md transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      Descargar PNG HD
                    </button>
                    <button
                      onClick={() => setActiveTab('card')}
                      className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-[#f0ede6] text-xs flex items-center gap-2 transition-colors"
                    >
                      <Printer className="w-4 h-4" />
                      Ver Tarjeta de Regalo
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: PRINTABLE CARD PREVIEW */}
          {activeTab === 'card' && (
            <div className="space-y-6">
              <div className="p-3 rounded-xl bg-[#1a1c29]/60 border border-[#c5a880]/20 text-xs text-[#d0ccc4] flex items-center justify-between">
                <span>Esta tarjeta está lista para imprimir y recortar. Puedes entregarla en un sobre.</span>
                <button
                  onClick={handlePrint}
                  className="px-3 py-1.5 rounded-lg bg-[#c5a880] text-[#0b0c10] font-medium text-xs flex items-center gap-1.5 shrink-0 ml-3"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Imprimir Tarjeta
                </button>
              </div>

              {/* Printable physical preview */}
              <div className="mx-auto max-w-sm p-8 rounded-2xl bg-[#faf8f5] text-[#1c1b18] shadow-2xl border border-neutral-300 text-center space-y-6 print:m-0 print:border-none print:shadow-none">
                <div className="space-y-1">
                  <span className="text-[10px] tracking-[0.3em] uppercase text-[#8c6b38] font-semibold">
                    Un viaje por nuestros recuerdos
                  </span>
                  <h3 className="font-serif text-xl text-[#222] font-normal">
                    Nuestra Historia
                  </h3>
                  <div className="w-10 h-[1px] bg-[#8c6b38]/40 mx-auto my-2" />
                </div>

                <div className="p-3 bg-white rounded-xl shadow-inner border border-neutral-200 inline-block mx-auto">
                  {qrDataUrl && (
                    <img src={qrDataUrl} alt="QR Code" className="w-40 h-40 object-contain mx-auto" />
                  )}
                </div>

                <p className="text-xs text-[#555] font-light leading-relaxed max-w-xs mx-auto italic font-serif">
                  &ldquo;Escanea este código con la cámara de tu celular para ver una pequeña parte de nuestra historia.&rdquo;
                </p>

                <div className="pt-2 border-t border-neutral-200/80">
                  <span className="text-[11px] font-serif text-[#888] tracking-widest uppercase">
                    — Christian
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: COMPLETE SETUP GUIDE */}
          {activeTab === 'guide' && (
            <div className="space-y-6 text-xs text-[#bab4a8]">
              <div className="p-4 rounded-xl bg-[#141520] border border-white/5 space-y-2">
                <h4 className="font-serif text-sm text-[#f0ede6] flex items-center gap-2">
                  <ImageIcon className="w-4 h-4 text-[#c5a880]" />
                  1. Cómo cambiar tus fotografías
                </h4>
                <p className="leading-relaxed">
                  Coloca tus imágenes en la carpeta <code className="text-[#c5a880] bg-black/40 px-1.5 py-0.5 rounded">public/fotos/</code> con los nombres:
                  <br />
                  <code className="text-[#c5a880]">foto01.jpg</code>, <code className="text-[#c5a880]">foto02.jpg</code>, <code className="text-[#c5a880]">foto03.jpg</code>, etc.
                  <br />
                  También puedes personalizar la portada en <code className="text-[#c5a880]">foto_portada.jpg</code> y las fotos finales en <code className="text-[#c5a880]">foto_final01.jpg</code>.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#141520] border border-white/5 space-y-2">
                <h4 className="font-serif text-sm text-[#f0ede6] flex items-center gap-2">
                  <FileText className="w-4 h-4 text-[#c5a880]" />
                  2. Cómo editar los textos y recuerdos
                </h4>
                <p className="leading-relaxed">
                  Abre el archivo <code className="text-[#c5a880] bg-black/40 px-1.5 py-0.5 rounded">src/data/memoriesData.ts</code> (o el archivo HTML/JS independiente).
                  Ahí encontrarás cada recuerdo con su título, fecha y descripción listos para editar en español.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#141520] border border-white/5 space-y-2">
                <h4 className="font-serif text-sm text-[#f0ede6] flex items-center gap-2">
                  <MusicIcon className="w-4 h-4 text-[#c5a880]" />
                  3. Cómo agregar tu música de fondo
                </h4>
                <p className="leading-relaxed">
                  Coloca tu canción favorita en <code className="text-[#c5a880] bg-black/40 px-1.5 py-0.5 rounded">public/musica/cancion.mp3</code>.
                  Si no colocas ninguna canción, la página incluye automáticamente un suave piano ambiental nostálgico generado por Web Audio API.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-[#141520] border border-white/5 space-y-2">
                <h4 className="font-serif text-sm text-[#f0ede6] flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#c5a880]" />
                  4. Cómo publicar gratis (Vercel / Netlify / GitHub Pages)
                </h4>
                <ol className="list-decimal list-inside space-y-1.5 pl-1 leading-relaxed">
                  <li><strong>Opción 1 (Vercel - Recomendada):</strong> Ve a <a href="https://vercel.com" target="_blank" rel="noreferrer" className="text-[#c5a880] underline">vercel.com</a>, sube tu repositorio de GitHub o arrastra la carpeta <code className="text-[#c5a880]">dist</code> construida con <code className="text-[#c5a880]">npm run build</code>. Tendrás un enlace gratuito tipo <code className="text-[#c5a880]">https://tu-proyecto.vercel.app</code>.</li>
                  <li><strong>Opción 2 (Netlify Drop):</strong> Arrastra la carpeta <code className="text-[#c5a880]">dist</code> a <a href="https://app.netlify.com/drop" target="_blank" rel="noreferrer" className="text-[#c5a880] underline">app.netlify.com/drop</a> y obtendrás tu URL al instante sin registrarte.</li>
                  <li><strong>Opción 3 (GitHub Pages):</strong> Puedes subir la versión estática (index.html, style.css, script.js) a un repositorio y activar GitHub Pages en Settings.</li>
                </ol>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-white/10 bg-[#13141f] flex justify-between items-center">
          <span className="text-[11px] text-[#8d887e]">
            Pensado con respeto, madurez y cuidado por el detalle.
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs text-[#f0ede6] font-medium transition-colors"
          >
            Cerrar
          </button>
        </div>
      </div>
    </div>
  );
};
