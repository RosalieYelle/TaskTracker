package com.tasktracker.backend.controller;

import com.tasktracker.backend.model.Goal;
import com.tasktracker.backend.model.TaskList;
import com.tasktracker.backend.service.TaskListService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

//Allow access to resources from different origins
@CrossOrigin(origins = "http://localhost:5173")
//Makes it a rest controller
@RestController
//base path for all endpoints in this controller
@RequestMapping("/api/lists")
public class TaskListController {

    private final TaskListService service;

    public TaskListController(TaskListService service) {
        this.service = service;
    }

    @PostMapping
    public TaskList createList(@RequestBody String name) {
        return service.createList(name);
    }

    @GetMapping
    public List<TaskList> getAllLists() {
        return service.getAllLists();
    }

    @PostMapping("/{listId}/goals")
    //@PathVariable => gets from the url
    public Goal addGoal(@PathVariable Long listId, @RequestBody String description) {
        return service.addGoalToList(listId, description);
    }
}
