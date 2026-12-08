
const Navbar = () => {
    return (
        <nav className='fixed top-0 left-0 z-50 md:p-9 p-4'>
            <a
              href='#'
              className='inline-flex items-center gap-2 rounded-full bg-[#faeade]/90 backdrop-blur-sm border border-[#523122]/20 px-4 py-2 text-[#523122] font-bold tracking-tight text-sm md:text-base shadow-sm'
            >
              <span className='inline-block size-2.5 rounded-full bg-[#a26833]' />
              VELVET ROAST
            </a>
        </nav>
    )
}
export default Navbar
