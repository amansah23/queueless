
import { useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { Download, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ShopQR() {
  const shop = JSON.parse(localStorage.getItem('shop') || 'null');
  const canvasRef = useRef(null);

  if (!shop?.slug) {
    return <div className="p-8">Shop details not found. Please login again.</div>;
  }

  const publicUrl = `${window.location.origin}/shop/${shop.slug}`;

  const downloadQR = () => {
    const canvas = document.getElementById('shop-qr');
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = 'QueueLess-Shop-QR.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="p-5 md:p-8">
      <div className="max-w-2xl mx-auto bg-white border rounded-2xl p-7 text-center">
        <h1 className="text-2xl font-bold text-gray-800">
          Your Shop QR Code
        </h1>

        <p className="text-sm text-gray-500 mt-2">
          Customers can scan this QR code to join your queue.
        </p>

        <div className="flex justify-center my-8">
          <div className="p-5 border rounded-2xl">
            <QRCodeCanvas
              id="shop-qr"
              value={publicUrl}
              size={240}
              level="H"
              includeMargin
            />
          </div>
        </div>

        <h2 className="font-semibold text-lg">{shop.shopName}</h2>

        <p className="text-sm text-gray-500 mt-2 break-all">
          {publicUrl}
        </p>

        <div className="flex flex-col sm:flex-row gap-3 justify-center mt-7">
          <button
            onClick={downloadQR}
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-3 rounded-xl flex items-center justify-center gap-2"
          >
            <Download size={18} /> Download QR
          </button>

          <a
            href={publicUrl}
            target="_blank"
            rel="noreferrer"
            className="border px-5 py-3 rounded-xl flex items-center justify-center gap-2"
          >
            <ExternalLink size={18} /> Preview Customer Page
          </a>
        </div>
      </div>
    </div>
  );
}
