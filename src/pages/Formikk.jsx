import { useFormik } from 'formik'
import React from 'react'
import * as yup from 'yup'

const Formikk = () => {
  let formikk = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: ""

    },

    onSubmit: (values) => {
      console.log(values);
    },

    validationSchema: yup.object({
      firstName: yup.string().required("first name is required"),
      lastName: yup.string().required("last name is required"),
      email: yup.string().required("email is required").email("Invalid email format"),
      password: yup.string().required("password must be at least 8 characters").matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "Password must contain at least 8 characters, one uppercase, one lowercase, one number and one special case character"
      ),
    })
  })

  // console.log(formikk.values);
  //console.log(formikk.errors);
  console.log(formikk.touched);
  return (
    <div>
      <input type="text" placeholder='first name' name='firstName' onChange={formikk.handleChange} onBlur={formikk.handleBlur} /> <br />
      <br />
      {(formikk.touched.firstName) && <small className='text-danger'>{formikk.errors.firstName}</small>}

      <input type="text" placeholder='last name' name='lastName' onChange={formikk.handleChange} onBlur={formikk.handleBlur}  /> <br />
      <br />
      {(formikk.touched.lastName) && <small className='text-danger'>{formikk.errors.lasttName}</small>}
      <input type="email" placeholder='email' name='email' onChange={formikk.handleChange} onBlur={formikk.handleBlur}  /> <br />
      <br />
      {(formikk.touched.email) && <small className='text-danger'>{formikk.errors.email}</small>}
      <input type="text" placeholder='password' name='password' onChange={formikk.handleChange} onBlur={formikk.handleBlur}  /> <br />
      <br />
      {(formikk.touched.password) && <small className='text-danger'>{formikk.errors.password}</small>}


      <button type='submit' onClick={formikk.handleSubmit} >Submit</button>
    </div>
  )
}

export default Formikk