namespace FootLocker.Models
{
    public class CheckoutViewModel
    {
        public string Name { get; set; } = "";
        public string Email { get; set; } = "";
        public string Phone { get; set; } = "";
        public string Country { get; set; } = "";
        public string City { get; set; } = "";
        public string CardNumber { get; set; } = "";
        public string CardName { get; set; } = "";
        public string ExpiryDate { get; set; } = "";
        public string Cvv { get; set; } = "";
    }
}
