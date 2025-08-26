import Button from './Button'

export default function ProfileCard({ pathImg, name, description, type }) {
  return (
    <div className='profileCard'>
    <div className='card'>
      <div className='divImg'>
        <img src={pathImg} alt={name} />
      </div>
      <h3>{name}</h3>
      <p>{description}</p>
    </div>
      <Button type={type}/>
    </div>
  )
}
