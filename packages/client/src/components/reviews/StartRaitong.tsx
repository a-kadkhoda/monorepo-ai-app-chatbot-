import { FaRegStar, FaStar } from 'react-icons/fa';

interface Props {
   value: number;
}

const StartRaitong = ({ value }: Props) => {
   const placeholders = [1, 2, 3, 4, 5];

   return (
      <div className="flex gap-1 text-yellow-500">
         {placeholders.map((p) =>
            p <= value ? <FaStar key={p} /> : <FaRegStar key={p} />
         )}
      </div>
   );
};

export default StartRaitong;
