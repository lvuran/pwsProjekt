package tvz.hr.pws.projekt.service;

import tvz.hr.pws.projekt.model.AppLog;

import java.util.List;

public interface LogsService {

    void save(String level, String logger, String message, String exception);

    List<AppLog> getAll();
}
