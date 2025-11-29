using Microsoft.AspNetCore.Mvc;
using FootLocker.Data;

namespace FootLocker.Controllers
{
    public class HomeController : Controller
    {
        public IActionResult Index()
        {
            var isLoggedIn = HttpContext.Session.GetString("IsLoggedIn");
            if (string.IsNullOrEmpty(isLoggedIn))
            {
                return RedirectToAction("Login", "Account");
            }
            
            // Mostrar productos destacados en la página principal
            var featuredProducts = ProductData.GetAllProducts().Take(6).ToList();
            return View(featuredProducts);
        }

        public IActionResult Brand(string id)
        {
            var isLoggedIn = HttpContext.Session.GetString("IsLoggedIn");
            if (string.IsNullOrEmpty(isLoggedIn))
            {
                return RedirectToAction("Login", "Account");
            }

            var products = ProductData.GetProductsByBrand(id);
            ViewBag.BrandName = id.ToUpper();
            return View(products);
        }
    }
}
