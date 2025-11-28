exports.CartPage = class CartPage {
    constructor(page){
        this.page = page;
        this.noOfProducts='//*[@id="tbodyid"]/tr/td[2]';
    }

    async checkProductInCart(productName) {
        const productsInCart=await this.page.$$(this.noOfProducts);
        for (const product of productsInCart) {
            console.log(await product.textContent());
            if (productName === await product.textContent()) {
                console.log('Product found in cart' + productName);
                return true;
                break;
            }
        }
        return false;
    }
}