import { useEffect, useState } from 'react'
import { supabase } from './supabase'

function App() {
  const [user, setUser] = useState(null)

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')

  const [contacts, setContacts] = useState([])

  useEffect(() => {
    checkUser()
  }, [])

  async function checkUser() {
    const { data } = await supabase.auth.getUser()

    if (data.user) {
      setUser(data.user)
      fetchContacts(data.user.id)
    }
  }

  async function signup() {
    const { error } = await supabase.auth.signUp({
      email,
      password,
    })

    if (error) {
      alert(error.message)
    } else {
      alert('Signup successful')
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
    const { data, error } = await supabase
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

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">

        <div className="bg-white p-6 rounded-2xl shadow-xl w-80">

          <h1 className="text-3xl font-bold text-center mb-6">
            Contact App
          </h1>

          <input
            type="email"
            placeholder="Email"
            className="border p-2 w-full mb-3 rounded"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Password"
            className="border p-2 w-full mb-4 rounded"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <button
            onClick={login}
            className="bg-blue-500 text-white w-full p-2 rounded mb-2"
          >
            Login
          </button>

          <button
            onClick={signup}
            className="bg-green-500 text-white w-full p-2 rounded"
          >
            Signup
          </button>

        </div>

      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <div className="max-w-xl mx-auto">

        <div className="flex justify-between items-center mb-6">

          <h1 className="text-3xl font-bold">
            My Contacts
          </h1>

          <button
            onClick={logout}
            className="bg-red-500 text-white px-4 py-2 rounded"
          >
            Logout
          </button>

        </div>

        <div className="bg-white p-4 rounded-xl shadow mb-6">

          <div className="flex gap-2">

            <input
              type="text"
              placeholder="Name"
              className="border p-2 flex-1 rounded"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
            />

            <input
              type="text"
              placeholder="Mobile"
              className="border p-2 flex-1 rounded"
              value={mobile}
              onChange={(e) =>
                setMobile(e.target.value)
              }
            />

            <button
              onClick={addContact}
              className="bg-blue-500 text-white px-4 rounded"
            >
              Save
            </button>

          </div>

        </div>

        <div className="space-y-3">

          {contacts.map((contact) => (

            <div
              key={contact.id}
              className="bg-white p-4 rounded-xl shadow flex justify-between items-center"
            >

              <div>
                <h2 className="font-bold text-lg">
                  {contact.name}
                </h2>

                <p className="text-gray-600">
                  {contact.mobile}
                </p>
              </div>

              <button
                onClick={() =>
                  deleteContact(contact.id)
                }
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>

            </div>

          ))}

        </div>

      </div>

    </div>
  )
}

export default App