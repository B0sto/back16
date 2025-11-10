let orders = [];

function getAllOrders(req, res) {
  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 5;
  const start = (page - 1) * limit;
  const end = start + limit;

  const paginated = orders.slice(start, end);

  res.json({
    total: orders.length,
    currentPage: page,
    totalPages: Math.ceil(orders.length / limit),
    data: paginated
  });
}

function getOrderById(req, res) {
  const id = Number(req.params.id);
  const order = orders.find(o => o.id === id);
  if (!order) return res.status(404).json({ error: "Order not found" });
  res.json(order);
}

function createOrder(req, res) {
  const { productName, quantity, totalPrice, status } = req.body;

  if (!productName)
    return res.status(400).json({ error: "productName is required" });

  if (quantity > 10)
    return res.status(400).json({ error: "Quantity cannot exceed 10" });

  if (totalPrice > 500)
    return res.status(400).json({ error: "Total price cannot exceed 500" });

  const newOrder = {
    id: orders.length ? orders[orders.length - 1].id + 1 : 1,
    productName,
    quantity,
    totalPrice,
    status: status || "pending"
  };

  orders.push(newOrder);
  res.status(201).json(newOrder);
}

function updateOrder(req, res) {
  const id = Number(req.params.id);
  const role = req.headers.role;
  const { productName, quantity, totalPrice, status } = req.body;

  const index = orders.findIndex(o => o.id === id);
  if (index === -1)
    return res.status(404).json({ error: "Order not found" });

  if (role === "editor") {
    if (status === undefined)
      return res.status(403).json({ error: "Editors can only change status" });
    orders[index].status = status;
    return res.json(orders[index]);
  }

  if (role === "admin") {
    if (quantity > 10)
      return res.status(400).json({ error: "Quantity cannot exceed 10" });
    if (totalPrice > 500)
      return res.status(400).json({ error: "Total price cannot exceed 500" });

    orders[index] = {
      ...orders[index],
      ...(productName && { productName }),
      ...(quantity && { quantity }),
      ...(totalPrice && { totalPrice }),
      ...(status && { status })
    };

    return res.json(orders[index]);
  }

  res.status(403).json({ error: "Access denied" });
}

function deleteOrder(req, res) {
  const id = Number(req.params.id);
  const index = orders.findIndex(o => o.id === id);

  if (index === -1)
    return res.status(404).json({ error: "Order not found" });

  orders.splice(index, 1);
  res.json({ message: "Order deleted successfully" });
}

module.exports = {
  getAllOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder
};
