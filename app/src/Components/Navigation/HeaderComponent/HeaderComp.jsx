import { Link, NavLink } from 'react-router'
import logo from '../../../assets/Pictures/Logo.png'
import { menubar } from '../../../Utils/Menu'
import { FiUser } from "react-icons/fi";

const HeaderComp = () => {
    return (
        <div>
            {/*Parent Header */}
            <div className='flex items-center w-full h-[70px] pl-[100px] pr-[100px]'>

                {/* Logo Section */}
                <div className='w-[20%] flex items-center justify-start'>
                    <Link to='/'>
                        <img src={logo} alt="logo" className="w-[80%]" />
                    </Link>
                </div>
                {/*Menu Section */}
                <div className='w-[70%] flex items-center pl-10 pr-10 justify-between'>
                    {
                        menubar?.map((items, index) => {
                            return (
                                <div
                                    key={index}
                                >
                                    <NavLink
                                        to={items?.path}
                                        className='text-[14px] text-[#363636] hover:font-semibold '
                                    >{items?.name}</NavLink>
                                </div>
                            )
                        })
                    }
                </div>

                <div className='flex items-center justify-center w-[10%] '>
                    <Link to='/login'>
                        <button className='font-lato flex items-center justify-center gap-1 cursor-pointer bg-[#002C8B] text-white py-[8px] px-[16px] text-[12px] rounded-md'><FiUser /> Login</button>
                    </Link>
                </div>

            </div>
        </div>
    )
}

export default HeaderComp
