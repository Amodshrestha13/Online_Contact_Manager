import { Search, UserPlus, Pencil, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import axios from "axios"

function Contacts(){

    const[contacts, setContacts]=useState([])
    const [inputName, setinputName] = useState("")
    const [category, setCategory] = useState("")
    const [fullName, setFullName] = useState("")
    const [email, setEmail] = useState("")
    const [phone_number, setPhone_number] =useState("")
    const [company, setCompany]= useState("")
    const [address, setAddress] = useState("")
    const [editingId, setEditingId] = useState(null)

  // Fetching data from backend.
    const getContacts =async()=>{
        try{
            const response = await axios.get('http://localhost:8000/contacts/find')
            setContacts(response.data.data)

        }
        catch(err){
            console.log("error getting data", err)
        }
    }

    useEffect(()=>{
      getContacts()
    },[])

// Filtering data from contacts that is later mapped while displaying data/contacts.
  const filteredProducts = contacts.filter((item) =>
  (item.fullName || "")
    .toLowerCase()
    .includes(inputName.trim().toLowerCase()))

    // Responsible for adding new contacts
  const addContacts = async ()=>{
    try{
      const newContact={

        fullName : fullName,
        email : email,
        phone_number: phone_number,
        address : address,
        category : category,
        company : company
      }

      const res= await axios.post('http://localhost:8000/contacts/create', newContact)
      console.log("response", res.data)
      await getContacts()
      setFullName("")
      setEmail("")
      setPhone_number("")
      setCompany("")
      setCategory("")

    }
    catch(err){
      console.log("error adding data", err)
    }
  }
  
// Responxible for deletating data.
  const deleteContact = async (id) => {
  try {
    await axios.delete(`http://localhost:8000/contacts/delete/${id}`)

    getContacts()
  } catch (err) {
    console.log("Error deleting contact", err)
  }
}
  
// Responsible for editing data.
  const editContact = async () => {
  try {
    const update = {
      fullName,
      email,
      phone_number,
      address,
      category,
      company
    }

    const res = await axios.put(
      `http://localhost:8000/contacts/update/${editingId}`,
      update
    )

    console.log("Response:", res.data)

    await getContacts()

    setEditingId(null)
    setFullName("")
    setEmail("")
    setPhone_number("")
    setAddress("")
    setCompany("")
    setCategory("")

  } catch (err) {
    console.log("Error updating contact", err)
  }
}
const handleEdit = (item) => {
  setEditingId(item._id)
  setFullName(item.fullName)
  setEmail(item.email)
  setPhone_number(item.phone_number)
  setAddress(item.address)
  setCompany(item.company)
  setCategory(item.category)
}
// Checks if the data is for adding or editing.
  const handleSubmit = () => (editingId ? editContact() : addContacts())
// Responsible for cancel button in add/edit form.
  const resetForm = () => {
  setFullName("")
  setEmail("")
  setPhone_number("")
  setCategory("")
  setEditingId(null)
  setAddress("")
  setCompany("")
  
}

    return(
        <>
         
<div className="min-h-screen bg-slate-50 text-left">

  {/* Header */}
  <header className="bg-gradient-to-r from-teal-950 via-teal-900 to-teal-800 px-5 py-10 text-white sm:px-8">
    <div className="mx-auto max-w-7xl">
      
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
        Contact Manager
      </h1>
      <p className="mt-2 text-sm text-teal-100 sm:text-base">
        Manage your professional and personal connections.
      </p>
    </div>
  </header>

  <main className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-7 px-4 py-8 sm:px-8 lg:grid-cols-12">

    {/* Add Contact Form */}
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 lg:col-span-4">

      <div className="mb-7 flex items-center gap-3">
        

        <div>
          <h2 className="text-xl font-bold text-slate-800">
            Add Contact
          </h2>
          <p className="text-xs text-slate-500">
            Enter contact information
          </p>
        </div>
      </div>

      <div className="space-y-5">

        <label className="block text-sm font-semibold text-slate-700">
          Full Name
          <input
            type="text"
            placeholder="Enter full name"
            id="name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-600/10"
          />
        </label>

        <label className="block text-sm font-semibold text-slate-700">
          Phone Number
          <input
            type="tel"
            placeholder="Enter phone number"
            id="phoneNumber"
            value={phone_number}
            onChange={(e) => setPhone_number(e.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-600/10"
          />
        </label>

        <label className="block text-sm font-semibold text-slate-700">
          Email Address
          <input
            type="email"
            placeholder="Enter email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-600/10"
          />
        </label>

        <label className="block text-sm font-semibold text-slate-700">
          Address
          <input
            type="text"
            placeholder="Enter address"
            id="address"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-600/10"
          />
        </label>

        <label className="block text-sm font-semibold text-slate-700">
          Company
          <input
            type="text"
            placeholder="Enter company name"
            id="company"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-600/10"
          />
        </label>

        <label className="block text-sm font-semibold text-slate-700">
          Category
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-2 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-600/10"
          >
            <option value="">Select category</option>
            <option value="Software Development">Software Development</option>
            <option value="UI/UX">UI/UX</option>
            <option value="Digital Marketing">Digital Marketing</option>
            <option value="Sales and Marketing">Sales and Marketing</option>
            <option value="HR">HR</option>
          </select>
        </label>

        <button
          onClick={handleSubmit}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-teal-800 py-3.5 font-semibold text-white shadow-sm transition hover:bg-teal-900 active:scale-[0.98]"
        >
          <UserPlus size={18} />
         {editingId ? "Save changes" : "Add Contact"}
        </button>
        <button
          onClick={resetForm}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-400 py-3.5 font-semibold text-white shadow-sm transition hover:bg-teal-900 active:scale-[0.98]"
        >
          
         cancel
        </button>

      </div>
    </section>

    {/* Contact List */}
    <section className="min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-8">

      {/* List Header */}
      <div className="flex flex-col gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">

        <div>
          <h2 className="text-xl font-bold text-slate-800">
            All Contacts
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {filteredProducts.length} contacts available
          </p>
        </div>

        <div className="relative w-full sm:max-w-xs">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="search"
            placeholder="Search contacts..."
            value={inputName}
            onChange={(e) => setinputName(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm outline-none transition focus:border-teal-600 focus:bg-white focus:ring-4 focus:ring-teal-600/10"
          />
        </div>

      </div>

      {/* Contact Cards */}
      <div className="divide-y divide-slate-100">

        {filteredProducts.length > 0 ? (

          filteredProducts.map((item, index) => (

            <div
              key={item._id || index}
              className="p-5 transition hover:bg-slate-50/80 sm:p-6"
            >

              {/* Profile */}
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                <div className="flex min-w-0 items-center gap-3">

                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-teal-100 text-lg font-bold text-teal-800">
                    {item.fullName?.charAt(0).toUpperCase() || "?"}
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate font-bold text-slate-800">
                      {item.fullName}
                    </h3>

                    <p className="truncate text-sm text-slate-500">
                      {item.email}
                    </p>
                  </div>

                </div>

                <span className="w-fit rounded-full bg-teal-50 px-3 py-1.5 text-xs font-semibold text-teal-800 ring-1 ring-teal-100">
                  {item.category || "General"}
                </span>

              </div>

              {/* Details */}
              <div className="mt-5 grid grid-cols-1 gap-4 rounded-xl bg-slate-50 p-4 sm:grid-cols-2 xl:grid-cols-3">

                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Phone
                  </p>
                  <p className="mt-1 break-words text-sm font-medium text-slate-700">
                    {item.phone_number || "Not provided"}
                  </p>
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Address
                  </p>
                  <p className="mt-1 break-words text-sm font-medium text-slate-700">
                    {item.address || "Not provided"}
                  </p>
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Company
                  </p>
                  <p className="mt-1 break-words text-sm font-medium text-slate-700">
                    {item.company || "Not provided"}
                  </p>
                </div>

              </div>

              {/* Actions */}
              <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:justify-end">

                <button
                  onClick={() => handleEdit(item)}
                  className="flex items-center justify-center gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-100"
                >
                  <Pencil size={16} />
                  Edit
                </button>

                <button
                  onClick={() => deleteContact(item._id)}
                  className="flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100"
                >
                  <Trash2 size={16} />
                  Delete
                </button>

              </div>

            </div>

          ))

        ) : (

          <div className="px-6 py-20 text-center">


            <h3 className="font-bold text-slate-800">
              No contacts found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Try another search or add your first contact.
            </p>

          </div>

        )}

      </div>

    </section>

  </main>
</div>

        </>
    )
}
export default Contacts