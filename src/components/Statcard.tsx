// import React from 'react'
type StatcardProps = {
  title: string;
  value: number;
  icon: React.ReactNode;
};

const Statcard = ({ title, value, icon }: StatcardProps) => {
  return (
    <div className='bg-white p-4 rounded shadow-md '>
      <div className='flex items-center'>
        {icon}
        <h3 className='text-lg font-bold ml-2'>{title}</h3>
      </div>
      <p className='text-2xl font-bold mt-2'>{value}</p>
    </div>
  )
}

export default Statcard
