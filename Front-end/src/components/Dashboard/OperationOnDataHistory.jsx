import React from "react";

export default function DataHistoryTable() {
    return (
        <>
            <div className="col-span-full bg-white p-9">
                <div className="list-content rounded-my shadow-md">
                    <div className="flex flex-col">
                        <div className="table-content overflow-x-auto sm:-mx-6 lg:-mx-8">
                            <div className="inline-block min-w-full sm:px-6 lg:px-8">
                                <div className="overflow-hidden"></div>
                                <table className="min-w-full text-left text-sm font-light rounded-md overflow-hidden">
                                    <thead
                                        className="border-b bg-fieldDrab-500 text-white font-medium ">
                                        <tr>
                                            <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[50px]">Id</th>
                                            <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Code Etab Edu</th>
                                            <th scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Code Gresa</th>

                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[50px]">1</td>
                                            <td scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Code Etab Edu</td>
                                            <td scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Code Gresa</td>
                                        </tr>
                                        <tr className="bg-fieldDrab-50">
                                            <td scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[50px]">2</td>
                                            <td scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Code Etab Edu</td>
                                            <td scope="col" className="px-6 py-4 min-w-[100px] md:min-w-[200px]">Code Gresa</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
} 