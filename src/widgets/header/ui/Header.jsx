import { useSelector } from 'react-redux'
import {
  selectUser,
  selectUserStatus,
} from '../../../entities/user/model/userSlice'

function Header() {
  const user = useSelector(selectUser)
  const userStatus = useSelector(selectUserStatus)

  let userMessage = 'Загрузка...'

  if (userStatus === 'succeeded' && user) {
    userMessage = `Привет, ${user.name}!`
  } else if (userStatus === 'failed') {
    userMessage = 'Не удалось загрузить пользователя'
  }

  return (
    <header className="header">
      <h1>🛒 Интернет-магазин</h1>
      <div className="user-info" aria-live="polite">{userMessage}</div>
    </header>
  )
}

export default Header
