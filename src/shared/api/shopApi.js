const products = [
  {
    id: 1,
    name: 'iPhone 14',
    price: 799,
    category: 'phones',
    image: 'https://via.placeholder.com/200',
    description: 'Новейший iPhone',
  },
  {
    id: 2,
    name: 'Samsung Galaxy S23',
    price: 699,
    category: 'phones',
    image: 'https://via.placeholder.com/200',
    description: 'Флагман Samsung',
  },
  {
    id: 3,
    name: 'MacBook Pro',
    price: 1999,
    category: 'laptops',
    image: 'https://via.placeholder.com/200',
    description: 'Мощный ноутбук Apple',
  },
  {
    id: 4,
    name: 'Dell XPS 13',
    price: 1299,
    category: 'laptops',
    image: 'https://via.placeholder.com/200',
    description: 'Премиум ноутбук Dell',
  },
  {
    id: 5,
    name: 'iPad Air',
    price: 599,
    category: 'tablets',
    image: 'https://via.placeholder.com/200',
    description: 'Планшет Apple',
  },
  {
    id: 6,
    name: 'Samsung Galaxy Tab',
    price: 399,
    category: 'tablets',
    image: 'https://via.placeholder.com/200',
    description: 'Планшет Samsung',
  },
]

const currentUser = {
  id: 1,
  name: 'Иван Иванов',
  email: 'ivan@example.com',
}

function wait(duration, signal) {
  return new Promise((resolve, reject) => {
    const timeoutId = setTimeout(() => {
      signal?.removeEventListener('abort', handleAbort)
      resolve()
    }, duration)

    function handleAbort() {
      clearTimeout(timeoutId)
      reject(signal.reason ?? new DOMException('Запрос отменён', 'AbortError'))
    }

    if (signal?.aborted) {
      handleAbort()
      return
    }

    signal?.addEventListener('abort', handleAbort, { once: true })
  })
}

export const shopApi = {
  async getProducts({ signal } = {}) {
    await wait(600, signal)
    return products.map((product) => ({ ...product }))
  },

  async getCurrentUser({ signal } = {}) {
    await wait(400, signal)
    return { ...currentUser }
  },

  async createOrder(items, { signal } = {}) {
    if (!items.length) {
      throw new Error('Нельзя оформить пустую корзину')
    }

    await wait(1000, signal)

    return {
      orderId: Date.now(),
      itemsCount: items.reduce((total, item) => total + item.quantity, 0),
    }
  },
}
