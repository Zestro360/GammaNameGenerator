export default function handler(req, res) {
    const { tags } = req.body;
    const nameParts = {
        elf: ['Lorien', 'Elrond', 'Thranduil'],
        warrior: ['Grom', 'Thorin', 'Balin'],
        magic: ['Merlin', 'Gandalf', 'Morgana'],
    };

    let names = [];
    tags.forEach(tag => {
        if (nameParts[tag]) {
            names = names.concat(nameParts[tag]);
        }
    });

    const name = names.length ? names[Math.floor(Math.random() * names.length)] : 'Unknown';

    res.status(200).json({ name });
}
