import { type Character } from "../services/characterService";

type Props = {
    character: Character;
};

const CharacterCard = ({ character }: Props) => {
    return (
        <div className="bg-gray-800 rounded-2xl p-4 shadow-lg transform transition hover:scale-105 hover:shadow-2xl">
            <img src={character.image} alt={character.name} className="w-full h-48 object-cover rounded-xl mb-3" />
            <h3 className="text-lg font-semibold">{character.name}</h3>
            <p className="text-sm text-gray-400">{character.species}</p>
        </div>
    );
};

export default CharacterCard;
