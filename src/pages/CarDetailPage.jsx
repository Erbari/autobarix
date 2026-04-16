import {useState, useEffect} from 'react'
import CarDetail from '../components/CarDetail'

const CarDetailPage = () => {
  const [isLoading, setIsLoading] = useState(true);
  
    useEffect(() => {
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 1500);
      return () => clearTimeout(timer);
    }, []);
  
    if (isLoading) {
      return (
        <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-9999">
          <div className="w-16 h-16 border-4 border-gray-800 border-t-orange-500 rounded-full animate-spin mb-4"></div>
          <p className="text-gray-500 animate-pulse uppercase tracking-[0.4em] text-[10px] font-bold">
            Drive Luxury
          </p>
        </div>
      );
    }
  
  return (
    <div>
      <CarDetail />
    </div>
  )
}

export default CarDetailPage
