namespace FootLocker.Models
{
    public class LoginViewModel
    {
        public string Email { get; set; } = "";
        public string Password { get; set; } = "";
    }

    public class OtpViewModel
    {
        public string Code { get; set; } = "";
    }

    public class ForgotPasswordViewModel
    {
        public string Email { get; set; } = "";
    }
}
