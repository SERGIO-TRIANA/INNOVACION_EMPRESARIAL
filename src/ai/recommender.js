function recommendBarbershops(location) {
    // Simulated data for barbershops
    const barbershops = [
        { name: "Barbería A", location: "Ciudad A", rating: 4.5 },
        { name: "Barbería B", location: "Ciudad B", rating: 4.0 },
        { name: "Barbería C", location: "Ciudad A", rating: 4.8 },
        { name: "Barbería D", location: "Ciudad C", rating: 4.2 },
        { name: "Barbería E", location: "Ciudad A", rating: 4.6 },
    ];

    // Filter barbershops based on the provided location
    const recommended = barbershops.filter(barbershop => barbershop.location === location);

    // Sort the recommended barbershops by rating in descending order
    recommended.sort((a, b) => b.rating - a.rating);

    return recommended;
}

export { recommendBarbershops };