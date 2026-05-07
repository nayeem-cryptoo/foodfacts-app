function FoodCard({ product }) {
  const { product_name, brands, nutriments, image_small_url } = product || {}

  return (
    <div className="food-card">
      {image_small_url ? (
        <img src={image_small_url} alt={product_name || 'product image'} />
      ) : (
        <img src={`https://via.placeholder.com/64?text=?`} alt="no image" />
      )}

      <div className="info">
        <h2>{product_name ? product_name : 'Unknown Product'}</h2>
        {brands && <p>Brand: {brands}</p>}

        <div className="nutriments">
          <span>Calories: {nutriments?.['energy-kcal_100g'] ?? 'N/A'} kcal</span>
          <span>Protein: {nutriments?.['proteins_100g'] ?? 'N/A'} g</span>
          <span>Carbs: {nutriments?.['carbohydrates_100g'] ?? 'N/A'} g</span>
          <span>Fat: {nutriments?.['fat_100g'] ?? 'N/A'} g</span>
        </div>
      </div>
    </div>
  )
}

export default FoodCard
