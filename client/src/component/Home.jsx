import React from 'react'

const Home = () => {
    return (
        <div className="w-full px-5 min-h-[calc(100vh-60px)]">
            <div className="w-full grid grid-cols-5 gap-9">
                <div className="w-full flex flex-col gap-2">
                    <label htmlFor="bookName">Book Name:</label>
                    <input type="text" id="bookName" className="border border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-offset-black" />
                </div>

                <div className="w-full flex flex-col gap-2">
                    <label htmlFor="bookTitle">Book Title:</label>
                    <input type="text" id="bookTitle" className="border-2 border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-offset-black" />
                </div>

                <div className="w-full flex flex-col gap-2">
                    <label htmlFor="author">Author:</label>
                    <input type="text" id="author" className="border-2 border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-offset-black" />
                </div>

                <div className="w-full flex flex-col gap-2">
                    <label htmlFor="sellerPrice">Seller Price:</label>
                    <input type="text" id="sellerPrice" className="border-2 border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-offset-black" />
                </div>

                <div className="w-full flex flex-col gap-2">
                    <label htmlFor="publisher">Publisher Date:</label>
                    <input type="Date" id="publisher" className="border-2 border-gray-300 rounded-md py-2 px-3 focus:outline-none focus:ring-2 focus:ring-offset-black" />
                </div>

            </div>

            <div className="w-full flex justify-end mt-5">
                <button className="bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded w-22 h-10 cursor-pointer" type="submit">
                    SUBMIT
                </button>
            </div>


            <div className="bg-white rounded-xl shadow-lg mt-8 overflow-hidden">
                <div className="px-6 py-4 border-b">
                    <h2 className="text-xl font-semibold text-gray-700">
                        Books List
                    </h2>
                </div>

                <table className="w-full">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-4 py-3 text-left">Book Name</th>
                            <th className="px-4 py-3 text-left">Book Title</th>
                            <th className="px-4 py-3 text-left">Author</th>
                            <th className="px-4 py-3 text-left">Price</th>
                            <th className="px-4 py-3 text-left">Publisher Date</th>
                            <th className="px-4 py-3 text-center">Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        <tr className="border-t hover:bg-gray-50">
                            <td className="px-4 py-3">React</td>
                            <td className="px-4 py-3">Learning React</td>
                            <td className="px-4 py-3">Alex Banks</td>
                            <td className="px-4 py-3">499</td>
                            <td className="px-4 py-3">2024-01-01</td>
                            <td className="px-4 py-3">
                                <div className="flex justify-center gap-2">
                                    <button className="bg-blue-500 text-white px-3 py-1 rounded">
                                        Edit
                                    </button>
                                    <button className="bg-red-500 text-white px-3 py-1 rounded">
                                        Delete
                                    </button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Home
