package tvz.hr.pws.projekt.service.implementation;

import org.springframework.stereotype.Service;
import tvz.hr.pws.projekt.model.AppLog;
import tvz.hr.pws.projekt.repository.LogsRepository;
import tvz.hr.pws.projekt.service.LogsService;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class LogsServiceImpl implements LogsService {
    private final LogsRepository logsRepository;

    public LogsServiceImpl(LogsRepository logsRepository) {
        this.logsRepository = logsRepository;
    }

    @Override
    public void save(String level, String logger, String message, String exception) {
        AppLog log = new AppLog();
        log.setTimestamp(LocalDateTime.now());
        log.setLevel(level);
        log.setLogger(logger);
        log.setMessage(message);
        log.setException(exception);
        logsRepository.save(log);
    }

    @Override
    public List<AppLog> getAll() {
        return logsRepository.findAll();
    }
}
