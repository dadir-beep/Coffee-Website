import React from 'react'
import './Contacts.css'


const Contacts = () => {
  return (
    <div className='contact-page' id='contact'>
      <h1 className='contact'><span className='contact-only'>CONTACT</span> US</h1>

      <div className='container' >
        <div className="row">
          <div className="col-md-6">
            <div>
              <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15955.343052993703!2d36.836454943777795!3d-1.2715952037726361!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f17252a068d4d%3A0x9e0fb8afac5fbf12!2sMasjid%20Al%20Ameen%20Mosque!5e0!3m2!1sen!2ske!4v1758733014904!5m2!1sen!2ske" width="100%" height="450" loading="lazy" ></iframe>
            </div>
          </div>

          <div className="col-md-6" >
            <div className='contact-second'>
              <h2>GET IN TOUCH</h2>
              <div className='contact-input'>
                <input type="text" placeholder='Name' />
              </div>
              <br />
              <div className='contact-input'>
                <input type="text" placeholder='Email' />
              </div>
              <br />
              <div className='contact-input'>
                <input type="text" placeholder='Phone Number' />
              </div>
              <br />
              <button>Send Message</button>
            </div>
          </div>
        </div>



      </div>
    </div>
  )
}

export default Contacts 