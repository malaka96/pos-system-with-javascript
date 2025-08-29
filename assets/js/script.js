let products = [
            { id: 1, name: "Cotton Shirt", category: "shirts", price: 29.99 },
            { id: 2, name: "Denim Jeans", category: "pants", price: 49.99 },
            { id: 3, name: "Leather Belt", category: "accessories", price: 19.99 },
        ];
        let customers = [];
        let cart = [];
        let orders = [];

        function showSection(sectionId) {
            document.querySelectorAll('section').forEach(section => section.classList.add('hidden'));
            document.getElementById(sectionId).classList.remove('hidden');
        }

        function filterProducts() {
            const category = document.getElementById('category').value;
            const productList = document.getElementById('product-list');
            productList.innerHTML = '';
            products
                .filter(p => category === 'all' || p.category === category)
                .forEach(product => {
                    const div = document.createElement('div');
                    div.className = 'p-2 border rounded flex justify-between';
                    div.innerHTML = `
                        <span>${product.name} - $${product.price}</span>
                        <button onclick="addToCart(${product.id})" class="px-2 py-1 bg-blue-500 text-white rounded hover:bg-blue-600">Add to Cart</button>
                    `;
                    productList.appendChild(div);
                });
        }

        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            cart.push({ ...product, cartId: Date.now() });
            updateCart();
        }

        function updateCart() {
            const cartItems = document.getElementById('cart-items');
            cartItems.innerHTML = '';
            cart.forEach(item => {
                const div = document.createElement('div');
                div.className = 'p-2 border-b flex justify-between';
                div.innerHTML = `
                    <span>${item.name} - $${item.price}</span>
                    <button onclick="removeFromCart(${item.cartId})" class="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600">Remove</button>
                `;
                cartItems.appendChild(div);
            });
            calculateTotal();
        }

        function removeFromCart(cartId) {
            cart = cart.filter(item => item.cartId !== cartId);
            updateCart();
        }

        function calculateTotal() {
            const subtotal = cart.reduce((sum, item) => sum + item.price, 0);
            const discount = parseFloat(document.getElementById('discount').value) || 0;
            const discountAmount = subtotal * (discount / 100);
            const total = subtotal - discountAmount;

            document.getElementById('subtotal').textContent = subtotal.toFixed(2);
            document.getElementById('discount-amount').textContent = discountAmount.toFixed(2);
            document.getElementById('total').textContent = total.toFixed(2);
        }

        function updateCustomerSelect() {
            const customerSelect = document.getElementById('customer-select');
            const customerSelectContainer = document.getElementById('customer-select-container');
            customerSelect.innerHTML = '<option value="Guest">Guest</option>';
            if (customers.length > 0) {
                customers.forEach(customer => {
                    const option = document.createElement('option');
                    option.value = customer.name;
                    option.textContent = customer.name;
                    customerSelect.appendChild(option);
                });
                customerSelectContainer.classList.remove('hidden');
            } else {
                customerSelectContainer.classList.add('hidden');
            }
        }

        function generateReceipt() {
            if (cart.length === 0) {
                alert('Cart is empty!');
                return;
            }
            const total = parseFloat(document.getElementById('total').textContent);
            const customerSelect = document.getElementById('customer-select');
            const customerName = customerSelect.value || 'Guest';

            const order = {
                id: Date.now(),
                customer: customerName,
                items: [...cart],
                total,
            };
            orders.push(order);
            cart = [];
            updateCart();
            updateOrders();
            alert('Receipt generated! Order added.');
        }

        function addCustomer() {
            const name = document.getElementById('customer-name').value;
            const email = document.getElementById('customer-email').value;
            if (name && email) {
                customers.push({ id: Date.now(), name, email });
                document.getElementById('customer-name').value = '';
                document.getElementById('customer-email').value = '';
                updateCustomers();
                updateCustomerSelect();
            }
        }

        function updateCustomers() {
            const customerList = document.getElementById('customer-list');
            customerList.innerHTML = '';
            customers.forEach(customer => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td class="p-2">${customer.name}</td>
                    <td class="p-2">${customer.email}</td>
                    <td class="p-2">
                        <button onclick="editCustomer(${customer.id})" class="px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600">Edit</button>
                        <button onclick="deleteCustomer(${customer.id})" class="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600">Delete</button>
                    </td>
                `;
                customerList.appendChild(tr);
            });
        }

        function editCustomer(id) {
            const customer = customers.find(c => c.id === id);
            document.getElementById('customer-name').value = customer.name;
            document.getElementById('customer-email').value = customer.email;
            deleteCustomer(id);
        }

        function deleteCustomer(id) {
            customers = customers.filter(c => c.id !== id);
            updateCustomers();
            updateCustomerSelect();
        }

        function addProduct() {
            const name = document.getElementById('product-name').value;
            const category = document.getElementById('product-category').value;
            const price = parseFloat(document.getElementById('product-price').value);
            if (name && price) {
                products.push({ id: Date.now(), name, category, price });
                document.getElementById('product-name').value = '';
                document.getElementById('product-price').value = '';
                updateProducts();
                filterProducts();
            }
        }

        function updateProducts() {
            const productList = document.getElementById('product-list-table');
            productList.innerHTML = '';
            products.forEach(product => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td class="p-2">${product.name}</td>
                    <td class="p-2">${product.category}</td>
                    <td class="p-2">$${product.price.toFixed(2)}</td>
                    <td class="p-2">
                        <button onclick="editProduct(${product.id})" class="px-2 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600">Edit</button>
                        <button onclick="deleteProduct(${product.id})" class="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600">Delete</button>
                    </td>
                `;
                productList.appendChild(tr);
            });
        }

        function editProduct(id) {
            const product = products.find(p => p.id === id);
            document.getElementById('product-name').value = product.name;
            document.getElementById('product-category').value = product.category;
            document.getElementById('product-price').value = product.price;
            deleteProduct(id);
        }

        function deleteProduct(id) {
            products = products.filter(p => p.id !== id);
            updateProducts();
            filterProducts();
        }

        function updateOrders() {
            const orderList = document.getElementById('order-list');
            orderList.innerHTML = '';
            orders.forEach(order => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td class="p-2">${order.id}</td>
                    <td class="p-2">${order.customer}</td>
                    <td class="p-2">$${order.total.toFixed(2)}</td>
                    <td class="p-2">
                        <button onclick="deleteOrder(${order.id})" class="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600">Delete</button>
                    </td>
                `;
                orderList.appendChild(tr);
            });
        }

        function deleteOrder(id) {
            orders = orders.filter(o => o.id !== id);
            updateOrders();
        }

        // Initialize
        filterProducts();
        updateCustomers();
        updateProducts();
        updateOrders();
        updateCustomerSelect();