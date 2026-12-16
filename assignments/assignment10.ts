function maxProfit(prices: number[]): number {
    let minPrice: number = prices[0]; 
    let maxProfit: number = 0; 

    for (let i = 1; i < prices.length; i++) {
        if (prices[i] < minPrice) {
            minPrice = prices[i];     // Found a new lowest price to buy
        } else if (prices[i] - minPrice > maxProfit) {
            maxProfit = prices[i] - minPrice; // Found a higher profit to sell
        }
    }

    return maxProfit;
}

console.log(maxProfit([7, 1, 5, 3, 6, 4])); 
console.log(maxProfit([7, 6, 4, 3, 1])); 
