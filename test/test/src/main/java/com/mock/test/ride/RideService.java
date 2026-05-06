package com.mock.test.ride;


import org.springframework.stereotype.Service;

import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class RideService {

    private List<Ride> getAllRides() {
        return Arrays.asList(
            new Ride(1, 200.0, true,  60),
            new Ride(2, 150.0, false, 40),
            new Ride(3, 300.0, true,  80)
        );
    }

    public RideResponse getSurgeRides() {
        List<Ride> allRides = getAllRides();

        List<Ride> surgeRides = allRides.stream()
            .filter(ride -> ride.isPeakTime() && ride.getDemand() > 50)
            .collect(Collectors.toList());

        surgeRides.forEach(ride -> ride.setFare(ride.getFare() * 1.25));

        int totalRides = surgeRides.size();
        double totalFare = surgeRides.stream()
            .mapToDouble(Ride::getFare)
            .sum();

        return new RideResponse(totalRides, totalFare, surgeRides);
    }
}