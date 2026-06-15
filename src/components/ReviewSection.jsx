function ReviewSection() {
  const reviews = [
    {
      id: 1,
      name: "John",
      review:
        "The positive aspect was undoubtedly the efficiency of the service.",
    },
    {
      id: 2,
      name: "Smith",
      review:
        "Food was delicious and delivery was very quick.",
    },
    {
      id: 3,
      name: "Alex",
      review:
        "Excellent burgers and fries. Highly recommended.",
    },
  ];

  return (
    <div className="review-section">
      <h2>Customer Reviews</h2>

      <div className="review-grid">
        {reviews.map((item) => (
          <div className="review-card" key={item.id}>
            <h4>{item.name}</h4>
            <p>⭐⭐⭐⭐⭐</p>
            <p>{item.review}</p>
          </div>
        ))}
      </div>

      <div className="rating-box">
        <h1>3.4</h1>
        <p>⭐⭐⭐⭐</p>
        <small>1,360 Reviews</small>
      </div>
    </div>
  );
}

export default ReviewSection;