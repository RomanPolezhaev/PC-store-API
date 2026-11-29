export function errorHandler(error, req, res, next) {
  console.error(error);

  // Некорректный JSON в теле запроса
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({
      error: "Invalid JSON format",
    });
  }

  // Значение не помещается в поле базы данных
  if (error.code === "P2000") {
    return res.status(400).json({
      error: "A provided value is too long for the database field",
    });
  }

  // Нарушение уникальности (email, название категории и т.д.)
  if (error.code === "P2002") {
    const fields = error.meta?.target;

    return res.status(409).json({
      error: "A record with this value already exists",
      ...(fields ? { fields } : {}),
    });
  }

  // Нарушение внешнего ключа
  if (error.code === "P2003" || error.code === "P2014") {
    return res.status(409).json({
      error: "Operation conflicts with related records",
    });
  }

  // Запись не найдена
  if (error.code === "P2025") {
    return res.status(404).json({
      error: "Resource not found",
    });
  }

  // Нарушение ограничения NOT NULL
  if (error.code === "P2011") {
    return res.status(400).json({
      error: "A required database field cannot be null",
    });
  }

  // Не передан обязательный аргумент или поле
  if (error.code === "P2012" || error.code === "P2013") {
    return res.status(400).json({
      error: "Required data is missing",
    });
  }

  // Ошибка валидации данных Prisma Client
  if (error.name === "PrismaClientValidationError") {
    return res.status(400).json({
      error: "Invalid data provided to the database",
    });
  }

  // Истёк тайм-аут ожидания соединения с пулом
  if (error.code === "P2024") {
    return res.status(503).json({
      error: "Database connection timeout. Please try again later",
    });
  }

  // Ошибка подключения к базе данных
  if (["P1001", "P1002", "P1008"].includes(error.code)) {
    return res.status(503).json({
      error: "Database is temporarily unavailable",
    });
  }

  // Остальные ошибки
  const statusCode = error.statusCode || 500;

  res.status(statusCode).json({
    error: statusCode === 500 ? "Internal server error" : error.message,
  });
}
