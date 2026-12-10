package com.routex.routex.service;

import com.routex.routex.dto.BusRequest;
import com.routex.routex.entity.Bus;
import com.routex.routex.repository.BusRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class BusService {
    private final BusRepository busRepository;

    public BusService(BusRepository busRepository) {
        this.busRepository = busRepository;
    }

    public List<Bus> getAll() {
        return busRepository.findAll();
    }

    public Bus getById(Long id) {
        return busRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Bus not found."));
    }

    public Bus add(BusRequest request) {
        Bus bus = new Bus();
        updateBus(bus, request);
        return busRepository.save(bus);
    }

    public Bus update(Long id, BusRequest request) {
        Bus bus = getById(id);
        updateBus(bus, request);
        return busRepository.save(bus);
    }

    public void delete(Long id) {
        busRepository.delete(getById(id));
    }

    private void updateBus(Bus bus, BusRequest request) {
        bus.setBusNumber(request.busNumber());
        bus.setRegistrationNumber(request.registrationNumber());
        bus.setModel(request.model());
        bus.setCapacity(request.capacity());
        bus.setDriverId(request.driverId());
        bus.setDriverName(request.driverName());
        bus.setDriverContact(request.driverContact());
        bus.setStatus(request.status());
    }
}
