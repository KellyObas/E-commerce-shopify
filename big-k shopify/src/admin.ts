import { getCurrentProfile, signOut } from './lib/auth';
import { getProducts, addProduct, updateProduct, deleteProduct } from './lib/products';
import { Product } from './lib/supabase';

let currentEditingId: string | null = null;

async function checkAdminAccess() {
  try {
    const profile = await getCurrentProfile();

    if (!profile || !profile.is_admin) {
      document.getElementById('accessDenied')!.style.display = 'block';
      document.getElementById('adminContent')!.style.display = 'none';
      return false;
    }

    document.getElementById('accessDenied')!.style.display = 'none';
    document.getElementById('adminContent')!.style.display = 'block';
    document.getElementById('adminName')!.textContent = `Welcome, ${profile.full_name || profile.email}`;
    return true;
  } catch (error) {
    console.error('Error checking admin access:', error);
    document.getElementById('accessDenied')!.style.display = 'block';
    document.getElementById('adminContent')!.style.display = 'none';
    return false;
  }
}

async function loadProducts() {
  try {
    const products = await getProducts();
    const tbody = document.getElementById('productsTableBody')!;

    if (products.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; padding: 40px; color: #666;">No products found. Add your first product!</td></tr>';
      return;
    }

    tbody.innerHTML = products.map(product => `
      <tr>
        <td><img src="${product.image}" alt="${product.name}" class="product-image-small" onerror="this.src='https://via.placeholder.com/60'"></td>
        <td>${product.name}</td>
        <td>${product.category}</td>
        <td>$${parseFloat(product.price.toString()).toFixed(2)}</td>
        <td>${product.stock}</td>
        <td>${product.rating} ⭐</td>
        <td>
          <div class="action-buttons">
            <button class="btn-edit" onclick="editProduct('${product.id}')">Edit</button>
            <button class="btn-delete" onclick="deleteProductHandler('${product.id}', '${product.name}')">Delete</button>
          </div>
        </td>
      </tr>
    `).join('');
  } catch (error) {
    console.error('Error loading products:', error);
    showMessage('Failed to load products', 'error');
  }
}

function showMessage(message: string, type: 'success' | 'error') {
  const container = document.getElementById('messageContainer')!;
  container.innerHTML = `<div class="${type}-message">${message}</div>`;
  setTimeout(() => {
    container.innerHTML = '';
  }, 5000);
}

function openModal(title: string, productId: string | null = null) {
  currentEditingId = productId;
  document.getElementById('modalTitle')!.textContent = title;
  document.getElementById('productModal')!.classList.add('active');

  if (productId) {
    loadProductData(productId);
  } else {
    (document.getElementById('productForm') as HTMLFormElement).reset();
    (document.getElementById('productId') as HTMLInputElement).value = '';
  }
}

function closeModal() {
  document.getElementById('productModal')!.classList.remove('active');
  (document.getElementById('productForm') as HTMLFormElement).reset();
  currentEditingId = null;
}

async function loadProductData(productId: string) {
  try {
    const products = await getProducts();
    const product = products.find(p => p.id === productId);

    if (product) {
      (document.getElementById('productId') as HTMLInputElement).value = product.id;
      (document.getElementById('productName') as HTMLInputElement).value = product.name;
      (document.getElementById('productDescription') as HTMLTextAreaElement).value = product.description;
      (document.getElementById('productCategory') as HTMLSelectElement).value = product.category;
      (document.getElementById('productPrice') as HTMLInputElement).value = product.price.toString();
      (document.getElementById('productStock') as HTMLInputElement).value = product.stock.toString();
      (document.getElementById('productRating') as HTMLInputElement).value = product.rating.toString();
      (document.getElementById('productImage') as HTMLInputElement).value = product.image;
    }
  } catch (error) {
    console.error('Error loading product data:', error);
    showMessage('Failed to load product data', 'error');
  }
}

async function handleFormSubmit(e: Event) {
  e.preventDefault();

  const name = (document.getElementById('productName') as HTMLInputElement).value;
  const description = (document.getElementById('productDescription') as HTMLTextAreaElement).value;
  const category = (document.getElementById('productCategory') as HTMLSelectElement).value;
  const price = parseFloat((document.getElementById('productPrice') as HTMLInputElement).value);
  const stock = parseInt((document.getElementById('productStock') as HTMLInputElement).value);
  const rating = parseFloat((document.getElementById('productRating') as HTMLInputElement).value);
  const image = (document.getElementById('productImage') as HTMLInputElement).value;

  try {
    if (currentEditingId) {
      await updateProduct(currentEditingId, {
        name,
        description,
        category,
        price,
        stock,
        rating,
        image,
      });
      showMessage('Product updated successfully!', 'success');
    } else {
      await addProduct({
        name,
        description,
        category,
        price,
        stock,
        rating,
        image,
      });
      showMessage('Product added successfully!', 'success');
    }

    closeModal();
    await loadProducts();
  } catch (error: any) {
    console.error('Error saving product:', error);
    showMessage(error.message || 'Failed to save product', 'error');
  }
}

(window as any).editProduct = (productId: string) => {
  openModal('Edit Product', productId);
};

(window as any).deleteProductHandler = async (productId: string, productName: string) => {
  if (confirm(`Are you sure you want to delete "${productName}"?`)) {
    try {
      await deleteProduct(productId);
      showMessage('Product deleted successfully!', 'success');
      await loadProducts();
    } catch (error: any) {
      console.error('Error deleting product:', error);
      showMessage(error.message || 'Failed to delete product', 'error');
    }
  }
};

document.getElementById('addProductBtn')!.addEventListener('click', () => {
  openModal('Add New Product');
});

document.getElementById('closeModal')!.addEventListener('click', closeModal);
document.getElementById('cancelBtn')!.addEventListener('click', closeModal);
document.getElementById('productForm')!.addEventListener('submit', handleFormSubmit);

document.getElementById('logoutBtn')!.addEventListener('click', async () => {
  try {
    await signOut();
    window.location.href = '/auth.html';
  } catch (error) {
    console.error('Error logging out:', error);
  }
});

document.getElementById('productModal')!.addEventListener('click', (e) => {
  if (e.target === document.getElementById('productModal')) {
    closeModal();
  }
});

async function init() {
  const hasAccess = await checkAdminAccess();
  if (hasAccess) {
    await loadProducts();
  }
}

init();
