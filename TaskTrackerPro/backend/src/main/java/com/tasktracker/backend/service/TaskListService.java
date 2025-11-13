package com.tasktracker.backend.service;

import java.util.*;
import com.tasktracker.backend.model.Goal;
import com.tasktracker.backend.model.TaskList;
import org.springframework.stereotype.Service;

@Service
public class TaskListService {

    //all lists
    private final Map<Long, TaskList> lists = new HashMap<>();
    private long listIdCounter = 1;
    private long goalIdCounter = 1;

    //creates the list and adds it to the hashmap
    public TaskList createList(String name) {
        TaskList list = new TaskList(listIdCounter++, name);
        lists.put(list.getId(), list);
        return list;
    }

    public List<TaskList> getAllLists() {
        return new ArrayList<TaskList>(lists.values());
    }

    public Optional<TaskList> getListById(Long id){
        return Optional.ofNullable(lists.get(id));
    }

    public Goal addGoalToList(Long listId, String description) {
        TaskList list = lists.get(listId);
        if (list == null) throw new NoSuchElementException("List not found");
        Goal goal = new Goal(goalIdCounter++, description);
        list.addGoal(goal);
        return goal;
    }
}
