import { useRef, useState } from 'react'
import { Link, } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { getUsersInfo, loginSelector, clearData } from '../store/contact/ContactSlice'

const Home = () => {
  const { data } = useSelector(loginSelector)

  // const userName = data?.items?.[0]?.login;
  // const userId = data?.items?.[0]?.id;

  const inputLogin = useRef(null);
  const dispatch = useDispatch();

  const [login, setLogin] = useState()

  const submit = (e) => {
    e.preventDefault()
    dispatch(getUsersInfo(login))
    inputLogin.current.value = "";
    setLogin("")
  }

  const inputHandler = () => {
    setLogin(inputLogin.current.value)
  }

  const handleClear = () => {
    dispatch(clearData())
  }

  return (
    <>
      <div className="finder">
        <div className="container">
          <div className="finder__label">
            <form className='finder__label_item' onSubmit={(e) => submit(e)}>
              <input type="text"
                placeholder='Search user...'
                className='finder__label_item_search'
                ref={inputLogin}
                onChange={inputHandler}
              />
              <button className='finder__label_item_btn' type="submit">
                Search
              </button>
              {
                data && (
                  <button className='finder__label_item_btn' type="button" onClick={handleClear}>
                    clear
                  </button>
                )
              }
            </form>
          </div>
        </div>
      </div>

      {
        data && (
          <>
            <div className="users">
              <div className="container">
                <div className="users__grid">
                  {data?.items?.map((user) => (
                    <div className="users__box" key={user.id}>
                      <div className="users__box_img">
                        <img src={user.avatar_url} alt={user.login} />
                      </div>
                      <h3 className="users__box_title">
                        {user.login}
                      </h3>
                      <Link
                        to={`/infouser/${user.login}`}
                        className="users__box_info"
                      >
                        More
                      </Link>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )
      }
    </>
  )
}

export default Home