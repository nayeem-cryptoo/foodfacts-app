function FoodCard({ product }) {
  const { product_name, brands, nutriments, image_small_url } = product || {}
  const fallbackImage =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><rect width="128" height="128" rx="16" fill="#e8eef7"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#5b6b82" font-family="Arial, Helvetica, sans-serif" font-size="14">No image</text></svg>'
    )

  return (
    <div className="food-card">
      {image_small_url ? (
        <img src={image_small_url} alt={product_name || 'product image'} />
      ) : (
        <img src={fallbackImage} alt="No product image available" />
      )}

      <div className="info">
        <h2>{product_name ? product_name : 'Unknown Product'}</h2>
        <p className="brand">{brands ? `Brand: ${brands}` : 'Brand: Unknown'}</p>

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
