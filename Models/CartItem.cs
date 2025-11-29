namespace FootLocker.Models
{
    public class CartItem
    {
        public int ProductId { get; set; }
        public string Name { get; set; } = "";
        public string Brand { get; set; } = "";
        public decimal Price { get; set; }
        public string Image { get; set; } = "";
        public string Size { get; set; } = "";
        public int Quantity { get; set; }
    }
}
