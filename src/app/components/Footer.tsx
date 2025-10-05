export default function Footer() {
    return (
      <footer className="bg-gray-900 text-gray-300 pt-10 pb-6">
        <div className="max-w-7xl mx-auto px-4">
          {/* Top section: Logo + colonnes */}
          <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-8">
            
            {/* Logo */}
            <div className="flex flex-col items-start space-y-2">
              <span className="text-2xl font-bold text-blue-500">Nir'Shop<span className="bg-blue-500 text-white px-2 py-1 rounded-full ml-1">.com</span></span>
              <p className="text-gray-400 text-sm">Le meilleur endroit pour vos achats en ligne.</p>
            </div>
  
            {/* Colonnes */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <h4 className="font-semibold text-white mb-2">À propos</h4>
                <ul className="space-y-1 text-gray-400 text-sm">
                  <li><a href="#" className="hover:text-white">Entreprise</a></li>
                  <li><a href="#" className="hover:text-white">Carrières</a></li>
                  <li><a href="#" className="hover:text-white">Actualités</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2">Aide</h4>
                <ul className="space-y-1 text-gray-400 text-sm">
                  <li><a href="#" className="hover:text-white">FAQ</a></li>
                  <li><a href="#" className="hover:text-white">Support client</a></li>
                  <li><a href="#" className="hover:text-white">Livraison</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2">Partenaires</h4>
                <ul className="space-y-1 text-gray-400 text-sm">
                  <li><a href="#" className="hover:text-white">Fournisseurs</a></li>
                  <li><a href="#" className="hover:text-white">Distributeurs</a></li>
                  <li><a href="#" className="hover:text-white">Affiliés</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2">Services</h4>
                <ul className="space-y-1 text-gray-400 text-sm">
                  <li><a href="#" className="hover:text-white">Paiement sécurisé</a></li>
                  <li><a href="#" className="hover:text-white">Retours faciles</a></li>
                  <li><a href="#" className="hover:text-white">Applications mobiles</a></li>
                </ul>
              </div>
            </div>
          </div>
  
          {/* Bottom copyright */}
          <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} Nir'Shop.com. Tous droits réservés.
          </div>
        </div>
      </footer>
    );
  }
  