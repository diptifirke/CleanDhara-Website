export default function QR() {
    return (
        <div className="container mx-auto py-8">
            <h2 className="text-2xl font-bold mb-6">QR Code</h2>
            <div className="flex justify-center">
                <img src="/qr.jpg" alt="QR Code" className="w-64 h-64 object-contain"/>
            </div>
        </div>
    );
}
