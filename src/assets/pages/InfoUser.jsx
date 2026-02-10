import React, { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { getUserByLogin, getUserRepos, loginSelector } from '../store/contact/ContactSlice'

const InfoUser = () => {


  const { login } = useParams();

  const dispatch = useDispatch();
  const { user, repos} = useSelector(loginSelector)


  useEffect(() => {
    dispatch(getUserByLogin(login));
    dispatch(getUserRepos(login))
  }, [login])


  console.log(user);

  return (
    <>
      {
        user ? (
          <div className="info">
            <div className="container">
              <div className="info__profile">
                <div className="info__profile_back">
                  <Link to="/" className='info__profile_back_btn'>
                    Back to file
                  </Link>
                </div>
                <div className="info__profile_about">
                  <div className="info__profile_about_img">
                    <img src={user.avatar_url} alt="" />
                  </div>
                  <div className="info__profile_about_git">
                    <a href={user.html_url} className="info__profile_about_git_link">Show GitHub profile</a>
                    <h3 className="info__profile__about_git_title">
                      Username: {user.login}
                    </h3>
                  </div>
                </div>
                <div className="info__profile_count">
                  <ul className="info__profile_count_list">
                    <li className="info__profile_count_list_item">
                      <p className="info__profile_count_list_item_p red">
                        Followers: {user.followers}
                      </p>
                    </li>
                    <li className="info__profile_count_list_item green">
                      <p className="info__profile_count_list_item_p">
                        Following: <span>{user.following}</span>
                      </p>
                    </li>
                    <li className="info__profile_count_list_item light_grey">
                      <p className="info__profile_count_list_item_p">
                        Repository: {user.public_repos}
                      </p>
                    </li>
                    <li className="info__profile_count_list_item dark_grey">
                      <p className="info__profile_count_list_item_p">
                        Gists: {user.public_gists}
                      </p>
                    </li>
                  </ul>
                </div>
                <div className="info__profile_post">
                  {
                    repos?.map((repo) => (
                     <div className="info__profile_post_box" key={repo.id}>
                    <a  href={repo.html_url} className="info__profile_post_box_title">
                      {repo.name}
                    </a>
                  </div>
                    ))
                  }
                </div>
              </div>
            </div>
          </div>
        ) : (
          <h1>
            Loading...
          </h1>
        )
      }

    </>
  )
}

export default InfoUser