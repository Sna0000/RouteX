package com.routex.routex.service;

import com.routex.routex.dto.ScheduleRequest;
import com.routex.routex.entity.Schedule;
import com.routex.routex.repository.BusRepository;
import com.routex.routex.repository.RouteRepository;
import com.routex.routex.repository.ScheduleRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ScheduleService {
    private final ScheduleRepository scheduleRepository;
    private final BusRepository busRepository;
    private final RouteRepository routeRepository;

    public ScheduleService(ScheduleRepository scheduleRepository, BusRepository busRepository, RouteRepository routeRepository) {
        this.scheduleRepository = scheduleRepository;
        this.busRepository = busRepository;
        this.routeRepository = routeRepository;
    }

    public List<Schedule> getAll() {
        return scheduleRepository.findAll();
    }

    public Schedule getById(Long id) {
        return scheduleRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Schedule not found."));
    }

    public Schedule add(ScheduleRequest request) {
        Schedule schedule = new Schedule();
        updateSchedule(schedule, request);
        return scheduleRepository.save(schedule);
    }

    public Schedule update(Long id, ScheduleRequest request) {
        Schedule schedule = getById(id);
        updateSchedule(schedule, request);
        return scheduleRepository.save(schedule);
    }

    public void delete(Long id) {
        scheduleRepository.delete(getById(id));
    }

    private void updateSchedule(Schedule schedule, ScheduleRequest request) {
        schedule.setBus(busRepository.findById(request.busId())
                .orElseThrow(() -> new IllegalArgumentException("Bus not found.")));
        schedule.setRoute(routeRepository.findById(request.routeId())
                .orElseThrow(() -> new IllegalArgumentException("Route not found.")));
        schedule.setPickupTime(request.pickupTime());
        schedule.setDropTime(request.dropTime());
        schedule.setPickupStop(request.pickupStop());
        schedule.setDropStop(request.dropStop());
    }
}
