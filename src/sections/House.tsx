import Photo from '../components/Photo'
import './House.css'

export default function House() {
  return (
    <section className="house" id="house">
      <h2>The best cloth goes where only you will see it.</h2>
      <figure className="house-main">
        <Photo name="workroom" alt="Checked jacket on a stand, white jackets hanging behind it" sizes="(min-width: 48rem) 40vw, 85vw" />
      </figure>
      <div className="house-text">
        <p>
          Every Corvessa piece starts with its lining. We choose that first, usually silk, often
          cherry red, and build the coat or the bag around it.
        </p>
        <p>
          It is a slow way to work and nobody on the street will notice. You will, each time you
          put your arm through the sleeve.
        </p>
        <a className="text-link" href="#collections">See the collections</a>
      </div>
    </section>
  )
}
