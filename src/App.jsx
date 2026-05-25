import { useEffect, useState } from 'react'
import { supabase } from './supabase'

function App() {

  const [user, setUser] = useState(null)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [showPassword, setShowPassword] =
    useState(false)

  const [passwordStrength, setPasswordStrength] =
    useState('')

  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')

  const [contacts, setContacts] = useState([])

  useEffect(() => {
    checkUser()
  }, [])

  async function checkUser() {

    const { data } =
      await supabase.auth.getUser()

    if (data.user) {
      setUser(data.user)
      fetchContacts(data.user.id)
    }
  }

  async function signup() {

    const { error } =
      await supabase.auth.signUp({
        email,
        password,
      })

    if (error) {
      alert(error.message)
    } else {
      alert('Signup Successful 🎉')
    }
  }

  async function login() {

    const { data, error } =
      await supabase.auth.signInWithPassword({
        email,
        password,
      })

    if (error) {
      alert(error.message)
      return
    }

    setUser(data.user)

    fetchContacts(data.user.id)
  }

  async function addContact() {

    if (!name || !mobile) {
      alert('Please fill all fields')
      return
    }

    const { error } = await supabase
      .from('contacts')
      .insert([
        {
          user_id: user.id,
          name,
          mobile,
        },
      ])

    if (error) {
      alert(error.message)
    } else {
      setName('')
      setMobile('')
      fetchContacts(user.id)
    }
  }

  async function fetchContacts(userId) {

    const { data, error } =
      await supabase
        .from('contacts')
        .select('*')
        .eq('user_id', userId)
        .order('id', { ascending: false })

    if (!error) {
      setContacts(data)
    }
  }

  async function deleteContact(id) {

    await supabase
      .from('contacts')
      .delete()
      .eq('id', id)

    fetchContacts(user.id)
  }

  async function logout() {

    await supabase.auth.signOut()

    setUser(null)
  }

  // ======================
  // LOGIN PAGE
  // ======================

  if (!user) {

    return (

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-purple-900 p-4">

        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl w-full max-w-md">

          <h1 className="text-4xl font-bold text-center text-white mb-2">
            Contact App
          </h1>

          <p className="text-center text-gray-300 mb-8">
            Premium Contact Manager
          </p>

          {/* EMAIL INPUT */}

          <input
            type="email"
            placeholder="Enter Email"
            className="w-full p-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-gray-400 mb-4 outline-none focus:ring-2 focus:ring-purple-500"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          {/* PASSWORD INPUT */}

          <div className="relative">

            <input
              type={
                showPassword
                  ? 'text'
                  : 'password'
              }

              placeholder="Enter Password"

              className="w-full p-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-purple-500"

              value={password}

              onChange={(e) => {

                setPassword(e.target.value)

                if (
                  e.target.value.length < 6
                ) {
                  setPasswordStrength('Weak')
                } else if (
                  e.target.value.length < 10
                ) {
                  setPasswordStrength('Medium')
                } else {
                  setPasswordStrength('Strong')
                }
              }}
            />

            {/* SHOW PASSWORD BUTTON */}

            <button
              type="button"

              onClick={() =>
                setShowPassword(
                  !showPassword
                )
              }

              className="absolute right-4 top-4 text-white"
            >
              {
                showPassword
                  ? '🙈'
                  : '👁️'
              }
            </button>

          </div>

          {/* PASSWORD STRENGTH */}

          <p className="text-sm mt-3 text-gray-300">
            Password Strength:
            <span className="ml-2 font-bold">

              {
                passwordStrength === 'Weak'
                  ? '🔴 Weak'
                  : passwordStrength ===
                    'Medium'
                  ? '🟡 Medium'
                  : passwordStrength ===
                    'Strong'
                  ? '🟢 Strong'
                  : ''
              }

            </span>
          </p>

          {/* LOGIN BUTTON */}

          <button
            onClick={login}

            className="w-full mt-6 bg-gradient-to-r from-purple-500 to-indigo-500 text-white p-4 rounded-2xl font-bold hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Login
          </button>

          {/* SIGNUP BUTTON */}

          <button
            onClick={signup}

            className="w-full mt-4 bg-green-500 text-white p-4 rounded-2xl font-bold hover:scale-105 transition-all duration-300 shadow-lg"
          >
            Signup
          </button>

        </div>

      </div>
    )
  }

  // ======================
  // CONTACT PAGE
  // ======================

  return (

    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-purple-900 p-6">

      <div className="max-w-3xl mx-auto">

        {/* HEADER */}

        <div className="flex justify-between items-center mb-8">

          <div>

            <h1 className="text-4xl font-bold text-white">
              My Contacts
            </h1>

            <p className="text-gray-300 mt-1">
              Manage your contacts easily
            </p>

          </div>

          <button
            onClick={logout}

            className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-2xl font-semibold transition-all"
          >
            Logout
          </button>

        </div>

        {/* ADD CONTACT CARD */}

        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-3xl shadow-xl mb-8">

          <div className="grid md:grid-cols-3 gap-4">

            <input
              type="text"
              placeholder="Enter Name"

              className="p-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-purple-500"

              value={name}

              onChange={(e) =>
                setName(e.target.value)
              }
            />

            <input
              type="text"
              placeholder="Enter Mobile"

              className="p-4 rounded-2xl bg-white/10 border border-white/20 text-white placeholder-gray-400 outline-none focus:ring-2 focus:ring-purple-500"

              value={mobile}

              onChange={(e) =>
                setMobile(e.target.value)
              }
            />

            <button
              onClick={addContact}

              className="bg-gradient-to-r from-purple-500 to-indigo-500 text-white rounded-2xl font-bold hover:scale-105 transition-all duration-300"
            >
              Save Contact
            </button>

          </div>

        </div>

        {/* CONTACT LIST */}

        <div className="space-y-4">

          {
            contacts.map((contact) => (

              <div
                key={contact.id}

                className="bg-white/10 backdrop-blur-xl border border-white/20 p-5 rounded-3xl shadow-xl flex justify-between items-center hover:scale-[1.02] transition-all duration-300"
              >

                <div>

                  <h2 className="text-2xl font-bold text-white">
                    {contact.name}
                  </h2>

                  <p className="text-gray-300 mt-1">
                    📞 {contact.mobile}
                  </p>

                </div>

                <button
                  onClick={() =>
                    deleteContact(contact.id)
                  }

                  className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-2xl transition-all"
                >
                  Delete
                </button>

              </div>
            ))
          }

        </div>

      </div>

    </div>
  )
}

export default App