using FootLocker.Models;

namespace FootLocker.Data
{
    public static class ProductData
    {
        public static List<Product> GetAllProducts()
        {
            return new List<Product>
            {
                // ADIDAS
                new Product { Id = 1, Name = "Forum Low Azul", Brand = "adidas", Price = 950, Image = "https://www.moov.com.ar/on/demandware.static/-/Sites-365-dabra-catalog/default/dw2a3d2efb/products/AD_G58002/AD_G58002-1.JPG", Sizes = new List<string> { "38", "39", "40", "41", "42", "43", "44" } },
                new Product { Id = 2, Name = "Gazelle Bad Bunny", Brand = "adidas", Price = 1200, Image = "/images/adidas-gazelle.jpg", Sizes = new List<string> { "38", "39", "40", "41", "42", "43" } },
                new Product { Id = 3, Name = "Campus Gris", Brand = "adidas", Price = 890, Image = "/images/adidas-campus.jpg", Sizes = new List<string> { "38", "39", "40", "41", "42", "43", "44" } },
                new Product { Id = 4, Name = "Superstar", Brand = "adidas", Price = 850, Image = "/images/adidas-superstar.jpg", Sizes = new List<string> { "36", "37", "38", "39", "40", "41", "42", "43", "44" } },
                new Product { Id = 5, Name = "Samba Clasico", Brand = "adidas", Price = 980, Image = "/images/adidas-samba.jpg", Sizes = new List<string> { "38", "39", "40", "41", "42", "43" } },
                new Product { Id = 6, Name = "Response Bad Bunny Crema", Brand = "adidas", Price = 1350, Image = "/images/adidas-response.jpg", Sizes = new List<string> { "39", "40", "41", "42", "43" } },
                new Product { Id = 7, Name = "Adi2000 Gris", Brand = "adidas", Price = 920, Image = "/images/adidas-adi2000.jpg", Sizes = new List<string> { "38", "39", "40", "41", "42", "43", "44" } },
                new Product { Id = 8, Name = "Ultraboost", Brand = "adidas", Price = 1450, Image = "/images/adidas-ultraboost.jpg", Sizes = new List<string> { "38", "39", "40", "41", "42", "43", "44", "45" } },
                new Product { Id = 9, Name = "Adizero", Brand = "adidas", Price = 1100, Image = "/images/adidas-adizero.jpg", Sizes = new List<string> { "39", "40", "41", "42", "43", "44" } },

                // NIKE
                new Product { Id = 10, Name = "Air Force One", Brand = "nike", Price = 950, Image = "/images/nike-airforce.jpg", Sizes = new List<string> { "38", "39", "40", "41", "42", "43", "44", "45" } },
                new Product { Id = 11, Name = "SB Jarritos", Brand = "nike", Price = 1400, Image = "/images/nike-jarritos.jpg", Sizes = new List<string> { "39", "40", "41", "42", "43" } },
                new Product { Id = 12, Name = "Dunk Panda", Brand = "nike", Price = 1100, Image = "/images/nike-dunk-panda.jpg", Sizes = new List<string> { "36", "37", "38", "39", "40", "41", "42", "43", "44" } },
                new Product { Id = 13, Name = "Dunk Cacao", Brand = "nike", Price = 1150, Image = "/images/nike-dunk-cacao.jpg", Sizes = new List<string> { "38", "39", "40", "41", "42", "43" } },
                new Product { Id = 14, Name = "Retro SE Blue", Brand = "nike", Price = 980, Image = "/images/nike-retro-blue.jpg", Sizes = new List<string> { "39", "40", "41", "42", "43", "44" } },
                new Product { Id = 15, Name = "Blazer Mid", Brand = "nike", Price = 890, Image = "/images/nike-blazer.jpg", Sizes = new List<string> { "38", "39", "40", "41", "42", "43", "44" } },

                // PUMA
                new Product { Id = 16, Name = "Slipstream", Brand = "puma", Price = 850, Image = "/images/puma-slipstream.jpg", Sizes = new List<string> { "38", "39", "40", "41", "42", "43", "44" } },
                new Product { Id = 17, Name = "Speedcat", Brand = "puma", Price = 920, Image = "/images/puma-speedcat.jpg", Sizes = new List<string> { "38", "39", "40", "41", "42", "43" } },
                new Product { Id = 18, Name = "Suede XL", Brand = "puma", Price = 870, Image = "/images/puma-suede.jpg", Sizes = new List<string> { "38", "39", "40", "41", "42", "43", "44" } },
                new Product { Id = 19, Name = "Palermo", Brand = "puma", Price = 890, Image = "/images/puma-palermo.jpg", Sizes = new List<string> { "38", "39", "40", "41", "42", "43" } },
                new Product { Id = 20, Name = "180 Blanco", Brand = "puma", Price = 950, Image = "/images/puma-180.jpg", Sizes = new List<string> { "39", "40", "41", "42", "43", "44" } },
                new Product { Id = 21, Name = "La France", Brand = "puma", Price = 1100, Image = "/images/puma-lafrance.jpg", Sizes = new List<string> { "38", "39", "40", "41", "42", "43" } },

                // CONVERSE
                new Product { Id = 22, Name = "Play", Brand = "converse", Price = 980, Image = "/images/converse-play.jpg", Sizes = new List<string> { "36", "37", "38", "39", "40", "41", "42", "43", "44" } },
                new Product { Id = 23, Name = "All Star Clasico", Brand = "converse", Price = 850, Image = "/images/converse-allstar.jpg", Sizes = new List<string> { "36", "37", "38", "39", "40", "41", "42", "43", "44", "45" } },
                new Product { Id = 24, Name = "Chuck 70 Canvas", Brand = "converse", Price = 920, Image = "/images/converse-chuck70.jpg", Sizes = new List<string> { "36", "37", "38", "39", "40", "41", "42", "43", "44" } },
                new Product { Id = 25, Name = "Dark Red", Brand = "converse", Price = 890, Image = "/images/converse-darkred.jpg", Sizes = new List<string> { "37", "38", "39", "40", "41", "42", "43" } },
                new Product { Id = 26, Name = "Platform", Brand = "converse", Price = 950, Image = "/images/converse-platform.jpg", Sizes = new List<string> { "36", "37", "38", "39", "40", "41", "42" } },

                // NEW BALANCE
                new Product { Id = 27, Name = "550 Gris", Brand = "newbalance", Price = 1100, Image = "/images/nb-550.jpg", Sizes = new List<string> { "38", "39", "40", "41", "42", "43", "44" } },
                new Product { Id = 28, Name = "9060", Brand = "newbalance", Price = 1450, Image = "/images/nb-9060.jpg", Sizes = new List<string> { "39", "40", "41", "42", "43", "44" } },
                new Product { Id = 29, Name = "530", Brand = "newbalance", Price = 980, Image = "/images/nb-530.jpg", Sizes = new List<string> { "38", "39", "40", "41", "42", "43", "44" } },
                new Product { Id = 30, Name = "327", Brand = "newbalance", Price = 920, Image = "/images/nb-327.jpg", Sizes = new List<string> { "36", "37", "38", "39", "40", "41", "42", "43" } },
                new Product { Id = 31, Name = "740", Brand = "newbalance", Price = 1050, Image = "/images/nb-740.jpg", Sizes = new List<string> { "39", "40", "41", "42", "43", "44" } },

                // JORDAN
                new Product { Id = 32, Name = "Retro 4 Military", Brand = "jordan", Price = 1500, Image = "/images/jordan-military.jpg", Sizes = new List<string> { "39", "40", "41", "42", "43", "44", "45" } },
                new Product { Id = 33, Name = "4 Oreo", Brand = "jordan", Price = 1450, Image = "/images/jordan-oreo.jpg", Sizes = new List<string> { "39", "40", "41", "42", "43", "44" } },
                new Product { Id = 34, Name = "Nike SB x Jordan Verde Beige", Brand = "jordan", Price = 1350, Image = "/images/jordan-sb.jpg", Sizes = new List<string> { "39", "40", "41", "42", "43" } },
                new Product { Id = 35, Name = "Travis Scott Jumpman", Brand = "jordan", Price = 1500, Image = "/images/jordan-travis.jpg", Sizes = new List<string> { "40", "41", "42", "43", "44" } },
                new Product { Id = 36, Name = "Low Travis Scott Olive", Brand = "jordan", Price = 1400, Image = "/images/jordan-olive.jpg", Sizes = new List<string> { "39", "40", "41", "42", "43", "44" } },
                new Product { Id = 37, Name = "Travis Scott Fragment Mocha", Brand = "jordan", Price = 1500, Image = "/images/jordan-mocha.jpg", Sizes = new List<string> { "39", "40", "41", "42", "43", "44" } },
                new Product { Id = 38, Name = "1 Low Paris", Brand = "jordan", Price = 1200, Image = "/images/jordan-paris.jpg", Sizes = new List<string> { "38", "39", "40", "41", "42", "43", "44" } }
            };
        }

        public static List<Product> GetProductsByBrand(string brand)
        {
            return GetAllProducts().Where(p => p.Brand.ToLower() == brand.ToLower()).ToList();
        }

        public static Product? GetProductById(int id)
        {
            return GetAllProducts().FirstOrDefault(p => p.Id == id);
        }
    }
}
