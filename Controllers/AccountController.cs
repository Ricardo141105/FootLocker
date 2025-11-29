using Microsoft.AspNetCore.Mvc;
using FootLocker.Models;

namespace FootLocker.Controllers
{
    public class AccountController : Controller
    {
        public IActionResult Login()
        {
            return View();
        }

        [HttpPost]
        public IActionResult Login(LoginViewModel model)
        {
            // Simulación de login - en producción validar contra base de datos
            if (!string.IsNullOrEmpty(model.Email) && !string.IsNullOrEmpty(model.Password))
            {
                HttpContext.Session.SetString("UserEmail", model.Email);
                HttpContext.Session.SetString("IsLoggedIn", "true");
                return RedirectToAction("Index", "Home");
            }
            ViewBag.Error = "Credenciales inválidas";
            return View(model);
        }

        public IActionResult LoginOtp()
        {
            return View();
        }

        [HttpPost]
        public IActionResult LoginOtp(OtpViewModel model)
        {
            // Simulación de OTP - en producción validar código real
            if (!string.IsNullOrEmpty(model.Code) && model.Code.Length == 6)
            {
                HttpContext.Session.SetString("IsLoggedIn", "true");
                return RedirectToAction("Index", "Home");
            }
            ViewBag.Error = "Código OTP inválido";
            return View(model);
        }

        public IActionResult ForgotPassword()
        {
            return View();
        }

        [HttpPost]
        public IActionResult ForgotPassword(ForgotPasswordViewModel model)
        {
            if (!string.IsNullOrEmpty(model.Email))
            {
                ViewBag.Success = "Se ha enviado un enlace de recuperación a tu correo";
                return View();
            }
            ViewBag.Error = "Ingresa un correo válido";
            return View(model);
        }

        public IActionResult Logout()
        {
            HttpContext.Session.Clear();
            return RedirectToAction("Login");
        }
    }
}
